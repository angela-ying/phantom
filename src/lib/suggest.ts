/**
 * Suggests sightseeing for the free time in a trip, with no network calls: works out each
 * day's free mornings, afternoons and evenings from flights, trains and bookings, which city
 * you're in, and picks ready-made area ideas that fit and haven't been planned yet.
 */

import { AREAS, cityKey, type AreaIdea, type AreaSight, type SlotPart } from '@/lib/areas';
import { datePart, formatTime, timePart } from '@/lib/dates';
import { nameKey } from '@/lib/guides';
import { DAY_PARTS, sightsHours } from '@/lib/sights';
import type { DayPart, Reservation, SightsPlan, TimelineDay } from '@/lib/types';

const WINDOWS: Record<SlotPart, [number, number]> = { morning: [540, 780], afternoon: [780, 1080], evening: [1080, 1290] };
/** Minimum free stretch (minutes) for a part of the day to count as free. */
const MIN_FREE: Record<SlotPart, number> = { morning: 150, afternoon: 150, evening: 120 };
const SLOTS: SlotPart[] = ['morning', 'afternoon', 'evening'];

interface Busy {
  from: number;
  to: number;
  /** "you land at 3:05 PM": used in "Free after …". */
  after: string;
  /** "the 12:39 PM train to Porto": used in "Free until …". */
  until: string;
}

export interface Suggestion {
  /** Stable id: date, part and area. */
  key: string;
  dayIndex: number;
  date: string;
  part: DayPart;
  city: string;
  area: AreaIdea;
  /** The area's sights, minus any already planned elsewhere on the trip. */
  sights: AreaSight[];
  /** Why this slot is free, e.g. "Free until the 12:39 PM train to Porto". */
  reason: string;
}

export interface SuggestOptions {
  /** Skip days before this date ("YYYY-MM-DD"). */
  today?: string;
  /** Suggestion keys the traveller turned down; the next best idea takes their place. */
  dismissed?: string[];
  /** Extra ideas, e.g. generated for a city not in the built-in list. */
  extraAreas?: AreaIdea[];
}

const minutes = (hhmm?: string) => {
  if (!hhmm) return undefined;
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
const at = (local?: string) => minutes(local ? timePart(local) : undefined);
const fmt = (min: number) => formatTime(`${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`);

/** Everything that takes up time on a day, with buffers for getting to stations and airports. */
function busyBlocks(day: TimelineDay, byId: Map<string, Reservation>, hasStayTonight: boolean): Busy[] {
  const out: Busy[] = [];
  for (const e of day.entries) {
    const r = byId.get(e.reservationId);
    const t = minutes(e.time) ?? (r?.kind === 'sights' && r.part ? minutes(DAY_PARTS[r.part].start) : undefined);
    if (!r || t === undefined) continue;
    const isEnd = e.key.endsWith(':end');
    switch (r.kind) {
      case 'flight':
      case 'train': {
        const flight = r.kind === 'flight';
        const where = r.arrival.city ?? (r.kind === 'train' ? r.arrival.name : undefined);
        if (isEnd) {
          out.push({ from: 0, to: t + (flight ? 75 : 30), after: `you arrive at ${fmt(t)}`, until: '' });
          break;
        }
        const arr = datePart(r.end?.local ?? '') === day.date ? at(r.end?.local) : undefined;
        const lastTrip = !hasStayTonight || arr === undefined;
        out.push({
          from: t - (flight ? 180 : 45),
          to: arr !== undefined && !lastTrip ? arr + (flight ? 75 : 30) : 1440,
          after: arr !== undefined ? `you arrive${where ? ` in ${where}` : ''} at ${fmt(arr)}` : '',
          until: flight ? `your ${fmt(t)} flight` : `the ${fmt(t)} train${where ? ` to ${where}` : ''}`,
        });
        break;
      }
      case 'activity':
      case 'restaurant':
      case 'other': {
        const end = at(r.end?.local) ?? t + (r.kind === 'restaurant' ? 105 : 120);
        const what = r.kind === 'restaurant' ? `dinner at ${fmt(t)}` : r.title;
        out.push({ from: t - 30, to: end + 15, after: r.kind === 'restaurant' ? 'dinner' : r.title, until: r.kind === 'restaurant' ? what : `${r.title} at ${fmt(t)}` });
        break;
      }
      case 'car':
        out.push(isEnd
          ? { from: t - 30, to: t + 15, after: 'the car drop-off', until: 'the car drop-off' }
          : { from: t, to: t + 45, after: 'the car pick-up', until: `the ${fmt(t)} car pick-up` });
        break;
      case 'sights': {
        const plan = r as SightsPlan;
        if (plan.part === 'anytime' && !timePart(plan.start.local)) break; // placed flexibly below
        const from = plan.part === 'full-day' ? 540 : t;
        const to = plan.part === 'full-day' ? 1080 : t + Math.round(sightsHours(plan) * 60);
        out.push({ from, to, after: plan.title, until: plan.title });
        break;
      }
      default:
        break;
    }
  }
  return out.sort((a, b) => a.from - b.from);
}

/** The longest free stretch inside [start, end], and what bounds it. */
function longestFree(busy: Busy[], start: number, end: number) {
  const blocks = busy.filter((b) => b.to > start && b.from < end).sort((a, b) => a.from - b.from);
  let best: { from: number; to: number; prev?: Busy; next?: Busy } = { from: start, to: start };
  let cursor = start;
  let prev: Busy | undefined;
  for (const b of blocks) {
    if (b.from - cursor > best.to - best.from) best = { from: cursor, to: b.from, prev, next: b };
    if (b.to > cursor) {
      cursor = b.to;
      prev = b;
    }
  }
  if (end - cursor > best.to - best.from) best = { from: cursor, to: end, prev };
  return { ...best, length: Math.max(0, best.to - best.from) };
}

function reasonFor(run: ReturnType<typeof longestFree>, part: DayPart, busy: Busy[] = []): string {
  // An arrival earlier in the day is worth mentioning even if it doesn't touch this slot.
  const arrival = busy.filter((b) => b.after.startsWith('you arrive') && b.to <= run.from).pop();
  const after = run.prev?.after ?? arrival?.after;
  const until = run.next?.until;
  if (after && until) return `Free after ${after}, until ${until}`;
  if (until) return `Free until ${until}`;
  if (after) return `Free after ${after}`;
  return part === 'full-day' ? 'Nothing booked all day' : `Nothing booked this ${part}`;
}

export function suggestPlans(days: TimelineDay[], reservations: Reservation[], opts: SuggestOptions = {}): Suggestion[] {
  const byId = new Map(reservations.map((r) => [r.id, r]));
  const tripIds = new Set(days.flatMap((d) => [...d.entries.map((e) => e.reservationId), d.stay?.id].filter(Boolean) as string[]));
  const tripItems = [...tripIds].map((id) => byId.get(id)).filter((r): r is Reservation => !!r);
  const planned = new Set(tripItems.flatMap((r) => (r.kind === 'sights' ? r.sights.map((s) => nameKey(s.name)) : [])));
  const booked = tripItems.filter((r) => r.kind !== 'sights').map((r) => nameKey(`${r.title} ${r.notes ?? ''}`)).join(' | ');
  const dismissed = new Set(opts.dismissed ?? []);
  const ideas = [...(opts.extraAreas ?? []), ...AREAS];
  const usedAreas = new Set<string>();
  const dayTripCities = new Set<string>();
  const out: Suggestion[] = [];

  const pick = (city: string, date: string, part: DayPart, free: number, fullDay: boolean) => {
    for (const area of ideas) {
      if (cityKey(area.city) !== cityKey(city) || !!area.fullDay !== fullDay || usedAreas.has(area.id)) continue;
      if (!fullDay && (!area.parts.includes(part as SlotPart) || area.hours * 60 > free + 30)) continue;
      if (dismissed.has(`${date}|${part}|${area.id}`)) continue;
      if (area.skipIfBooked?.some((w) => booked.includes(nameKey(w)))) continue;
      const sights = area.sights.filter((s) => !planned.has(nameKey(s.name)));
      if (sights.length < Math.min(2, area.sights.length)) continue;
      return { area, sights };
    }
    return undefined;
  };

  days.forEach((day, i) => {
    if (opts.today && day.date < opts.today) return;
    const lastNight = i > 0 ? days[i - 1].stay : undefined;
    const arrives = day.entries.some((e) => e.key.endsWith(':end') && ['flight', 'train'].includes(e.kind));
    // Still travelling (left home today, or on an overnight flight): nothing to plan.
    if (!lastNight && !arrives) return;
    const busy = busyBlocks(day, byId, !!day.stay);
    if (!lastNight) {
      // Before today's arrival you aren't in the city yet.
      const landed = Math.min(...busy.filter((b) => b.after.startsWith('you arrive')).map((b) => b.to));
      busy.push({ from: 0, to: landed, after: '', until: '' });
    }

    const firstDeparture = Math.min(
      ...day.entries.filter((e) => ['flight', 'train'].includes(e.kind) && e.key.endsWith(':start')).map((e) => minutes(e.time) ?? 1440),
      1440,
    );
    // Moving between cities with no flight or train booked (a drive or transfer): morning in the
    // old city, afternoon left for the journey, evening in the new one.
    const moving = !!lastNight?.place.city && !!day.stay?.place.city && cityKey(lastNight.place.city) !== cityKey(day.stay.place.city);
    const driving = moving && firstDeparture === 1440;
    const cityAt = (min: number) => {
      if (driving) return min < 780 ? lastNight?.place.city : min >= 1080 ? day.stay?.place.city : undefined;
      return min < firstDeparture ? lastNight?.place.city ?? day.stay?.place.city : day.stay?.place.city ?? lastNight?.place.city;
    };
    // Pace: one easy outing on the day you fly in from home, otherwise at most two a day.
    let budget = lastNight ? 2 : 1;

    const free = new Map(SLOTS.map((p) => [p, longestFree(busy, ...WINDOWS[p])] as const));
    const isFree = (p: SlotPart) => free.get(p)!.length >= MIN_FREE[p];
    const open = new Set(SLOTS.filter(isFree));

    // Flexible ("anytime") plans already on this day take the first open slots.
    for (const e of day.entries) {
      const r = byId.get(e.reservationId);
      if (r?.kind !== 'sights' || r.part !== 'anytime' || timePart(r.start.local)) continue;
      let need = Math.round(sightsHours(r) * 60);
      for (const p of SLOTS) {
        if (need <= 0) break;
        if (open.delete(p)) need -= free.get(p)!.length;
      }
    }

    const push = (part: DayPart, city: string, found: { area: AreaIdea; sights: AreaSight[] }, reason: string) => {
      budget -= part === 'full-day' ? 2 : 1;
      usedAreas.add(found.area.id);
      found.sights.forEach((s) => planned.add(nameKey(s.name)));
      out.push({ key: `${day.date}|${part}|${found.area.id}`, dayIndex: i, date: day.date, part, city, ...found, reason });
    };

    // A whole free day in one city: try a day trip first.
    const wholeDay = longestFree(busy, 540, 1080);
    const city = cityAt(540);
    if (lastNight && day.stay && !moving && wholeDay.length >= 480 && open.has('morning') && open.has('afternoon') && city && !dayTripCities.has(cityKey(city))) {
      const found = pick(city, day.date, 'full-day', wholeDay.length, true);
      if (found) {
        dayTripCities.add(cityKey(city));
        push('full-day', found.area.city, found, reasonFor(wholeDay, 'full-day', busy));
        open.delete('morning');
        open.delete('afternoon');
      }
    }

    // On arrival from home, prefer a gentle afternoon or evening over an early start.
    for (const p of lastNight ? SLOTS : (['afternoon', 'evening', 'morning'] as SlotPart[])) {
      if (budget <= 0) break;
      if (!open.has(p)) continue;
      const run = free.get(p)!;
      const c = cityAt(run.from);
      if (!c) continue;
      const found = pick(c, day.date, p, run.length, false);
      if (found) push(p, found.area.city, found, driving && p === 'evening' ? `After the drive to ${found.area.city}` : (lastNight ? reasonFor(run, p, busy) : `An easy first outing, ${reasonFor(run, p, busy).replace(/^Free a/, 'a')}`));
    }
  });
  return out;
}

/** Turns an accepted suggestion into a sights plan for the trip. */
export function planFromSuggestion(sg: Suggestion): SightsPlan {
  const full = sg.part === 'full-day';
  return {
    id: `sg_${sg.date}_${sg.part}_${sg.area.id}`,
    kind: 'sights',
    title: sg.area.name,
    part: sg.part,
    durationHours: full ? undefined : sg.area.hours,
    start: { local: sg.date },
    sights: sg.sights.map((s, n) => ({ id: `${sg.area.id}-${n}`, name: s.name, place: { name: s.name, lat: s.lat, lng: s.lng } })),
    confidence: 'manual',
  };
}
