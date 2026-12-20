/**
 * One-way sync of reservations into a dedicated Google Calendar.
 *
 * Uses the narrow `calendar.app.created` scope: the app can only see and edit
 * the calendar it created, never the rest of your calendars. Event ids are
 * derived from reservation ids so syncing is idempotent.
 */

import { addDays, datePart, timePart } from '@/lib/dates';
import { GoogleApiError, type GoogleRequest } from '@/lib/google/http';
import { hash } from '@/lib/ids';
import { DAY_PARTS, sightsHours } from '@/lib/sights';
import type { LocalTime, Reservation } from '@/lib/types';

const API = 'https://www.googleapis.com/calendar/v3';
export const CALENDAR_NAME = 'Trips (Phantom)';

type EventTime = { date: string } | { dateTime: string; timeZone?: string };

export interface CalendarEvent {
  id: string;
  summary: string;
  location?: string;
  description?: string;
  start: EventTime;
  end: EventTime;
  transparency?: 'opaque' | 'transparent';
  extendedProperties?: { private: Record<string, string> };
}

/**
 * Google event ids must be 5–1024 chars of base32hex (0-9, a-v). Two FNV
 * hashes in hex give a stable, collision-resistant id.
 */
export function eventId(key: string): string {
  const hex = (s: string) => parseInt(hash(s), 36).toString(16).padStart(8, '0');
  return `ph${hex(key)}${hex(`${key}#2`)}`;
}

function deviceTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

function addMinutes(local: string, minutes: number): string {
  const [d, t] = local.split('T');
  const [h, m] = t.split(':').map(Number);
  const total = h * 60 + m + minutes;
  const dayShift = Math.floor(total / 1440);
  const mins = ((total % 1440) + 1440) % 1440;
  const hh = String(Math.floor(mins / 60)).padStart(2, '0');
  const mm = String(mins % 60).padStart(2, '0');
  return `${addDays(d, dayShift)}T${hh}:${mm}`;
}

function timed(t: LocalTime, tz: string): EventTime {
  const local = t.local.length === 16 ? `${t.local}:00` : t.local;
  if (t.offset) return { dateTime: `${local}${t.offset}` };
  return { dateTime: local, timeZone: t.timeZone ?? tz };
}

/** Timed event with a default duration if no end is known; all-day if no time. */
function span(start: LocalTime, end: LocalTime | undefined, defaultMinutes: number, tz: string) {
  if (!timePart(start.local)) {
    const s = datePart(start.local);
    const e = end ? datePart(end.local) : s;
    return { start: { date: s }, end: { date: addDays(e > s ? e : s, 1) } };
  }
  const endTime: LocalTime =
    end && timePart(end.local) ? end : { ...start, local: addMinutes(start.local, defaultMinutes) };
  return { start: timed(start, tz), end: timed(endTime, tz) };
}

function describe(r: Reservation, extra: (string | undefined)[] = []): string {
  const lines = [
    r.confirmation ? `Confirmation: ${r.confirmation}` : undefined,
    r.provider ? `Provider: ${r.provider}` : undefined,
    ...extra,
    r.notes,
    r.confidence === 'heuristic' ? '⚠️ Auto-detected — please double-check details.' : undefined,
  ].filter((l): l is string => !!l);
  return [...lines, '', 'Synced by Phantom'].join('\n');
}

const tag = (r: Reservation, part: string) => ({ private: { phantomId: r.id, phantomPart: part } });

/** Map one reservation to the calendar events that represent it. */
export function toEvents(r: Reservation, tz: string = deviceTimeZone()): CalendarEvent[] {
  switch (r.kind) {
    case 'flight':
    case 'train': {
      const icon = r.kind === 'flight' ? '✈️' : '🚆';
      const from = r.departure.code ?? r.departure.name;
      return [
        {
          id: eventId(`${r.id}:main`),
          summary: `${icon} ${r.title}`,
          location: from ? `${r.departure.name ?? from}` : undefined,
          description: describe(r, [r.kind === 'flight' && r.seat ? `Seat: ${r.seat}` : undefined]),
          ...span(r.start, r.end, 120, tz),
          extendedProperties: tag(r, 'main'),
        },
      ];
    }
    case 'lodging':
      // An all-day block across the stay (checkout day exclusive) keeps the
      // calendar readable and shows "where am I sleeping" at a glance.
      return [
        {
          id: eventId(`${r.id}:stay`),
          summary: `🏨 ${r.title}`,
          location: r.place.address ?? r.place.name,
          description: describe(r, [
            `Check-in: ${r.start.local.replace('T', ' ')}`,
            `Check-out: ${r.end.local.replace('T', ' ')}`,
          ]),
          start: { date: datePart(r.start.local) },
          end: { date: datePart(r.end.local) > datePart(r.start.local) ? datePart(r.end.local) : addDays(datePart(r.start.local), 1) },
          transparency: 'transparent',
          extendedProperties: tag(r, 'stay'),
        },
      ];
    case 'car': {
      const events: CalendarEvent[] = [
        {
          id: eventId(`${r.id}:pickup`),
          summary: `🚗 Pick up: ${r.title}`,
          location: r.pickup.address ?? r.pickup.name,
          description: describe(r),
          ...span(r.start, undefined, 30, tz),
          extendedProperties: tag(r, 'pickup'),
        },
      ];
      if (r.end) {
        const drop = r.dropoff ?? r.pickup;
        events.push({
          id: eventId(`${r.id}:dropoff`),
          summary: `🚗 Return: ${r.title}`,
          location: drop.address ?? drop.name,
          description: describe(r),
          ...span(r.end, undefined, 30, tz),
          extendedProperties: tag(r, 'dropoff'),
        });
      }
      return events;
    }
    case 'sights': {
      const list = r.sights.map((x) => `${x.done ? '✓' : '•'} ${x.name}`);
      const base = {
        id: eventId(`${r.id}:main`),
        summary: `📍 ${r.title}`,
        location: r.sights.length === 1 ? (r.sights[0].place?.address ?? r.sights[0].name) : undefined,
        description: describe(r, list),
        transparency: 'transparent' as const,
        extendedProperties: tag(r, 'main'),
      };
      const date = datePart(r.start.local);
      if (r.part === 'full-day' && !timePart(r.start.local)) {
        return [{ ...base, start: { date }, end: { date: addDays(date, 1) } }];
      }
      const start: LocalTime = timePart(r.start.local)
        ? r.start
        : { ...r.start, local: `${date}T${DAY_PARTS[r.part ?? 'morning'].start}` };
      return [{ ...base, ...span(start, r.end, Math.round(sightsHours(r) * 60), tz) }];
    }
    default: {
      const icon = r.kind === 'restaurant' ? '🍽️' : r.kind === 'activity' ? '🎟️' : '📌';
      return [
        {
          id: eventId(`${r.id}:main`),
          summary: `${icon} ${r.title}`,
          location: r.place?.address ?? r.place?.name,
          description: describe(r),
          ...span(r.start, r.end, r.kind === 'restaurant' ? 90 : 120, tz),
          extendedProperties: tag(r, 'main'),
        },
      ];
    }
  }
}

/** Return the stored calendar id if it still exists, otherwise create one. */
export async function ensureCalendar(request: GoogleRequest, existingId?: string): Promise<string> {
  if (existingId) {
    try {
      await request(`${API}/calendars/${encodeURIComponent(existingId)}`);
      return existingId;
    } catch (e) {
      if (!(e instanceof GoogleApiError) || (e.status !== 404 && e.status !== 410)) throw e;
    }
  }
  const created = await request<{ id: string }>(`${API}/calendars`, {
    method: 'POST',
    body: { summary: CALENDAR_NAME, description: 'Travel plans imported by Phantom.' },
  });
  return created.id;
}

export interface SyncResult {
  calendarId: string;
  eventIds: string[];
  created: number;
  updated: number;
  deleted: number;
}

/**
 * Upsert every reservation's events and delete events this app created
 * previously that no longer correspond to a reservation.
 */
export async function syncCalendar(
  request: GoogleRequest,
  reservations: Reservation[],
  opts: { calendarId?: string; previousEventIds?: string[]; timeZone?: string } = {},
): Promise<SyncResult> {
  const calendarId = await ensureCalendar(request, opts.calendarId);
  const base = `${API}/calendars/${encodeURIComponent(calendarId)}/events`;
  const events = reservations.flatMap((r) => toEvents(r, opts.timeZone));
  let created = 0;
  let updated = 0;

  for (const ev of events) {
    try {
      // PUT also revives a previously deleted (cancelled) event with this id.
      await request(`${base}/${ev.id}`, { method: 'PUT', body: { ...ev, status: 'confirmed' } });
      updated++;
    } catch (e) {
      if (!(e instanceof GoogleApiError) || e.status !== 404) throw e;
      await request(base, { method: 'POST', body: ev });
      created++;
    }
  }

  const current = new Set(events.map((e) => e.id));
  let deleted = 0;
  for (const id of opts.previousEventIds ?? []) {
    if (current.has(id)) continue;
    try {
      await request(`${base}/${id}`, { method: 'DELETE' });
      deleted++;
    } catch (e) {
      if (!(e instanceof GoogleApiError) || (e.status !== 404 && e.status !== 410)) throw e;
    }
  }

  return { calendarId, eventIds: [...current], created, updated, deleted };
}
