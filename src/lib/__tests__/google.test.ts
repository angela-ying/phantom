import { demoReservations } from '@/lib/demo';
import { eventId, syncCalendar, toEvents } from '@/lib/google/calendar';
import { buildQuery, decodeBase64Url, messageToEmail, scanGmail } from '@/lib/google/gmail';
import { googleClient } from '@/lib/google/http';

import { hotelEmailHtml } from './fixtures/emails';

const toB64Url = (s: string) => Buffer.from(s, 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

describe('gmail', () => {
  it('decodes base64url UTF-8 bodies', () => {
    const s = 'Café → Lisboa ✈️ 東京';
    expect(decodeBase64Url(toB64Url(s))).toBe(s);
  });

  it('builds incremental queries', () => {
    expect(buildQuery()).toContain('newer_than:1y');
    expect(buildQuery(1800000000)).toContain('after:1800000000');
  });

  it('pulls html and text parts from nested multipart messages', () => {
    const email = messageToEmail({
      id: 'm1',
      payload: {
        headers: [
          { name: 'Subject', value: 'Booking confirmed' },
          { name: 'From', value: 'hotel@example.com' },
        ],
        mimeType: 'multipart/mixed',
        parts: [
          {
            mimeType: 'multipart/alternative',
            parts: [
              { mimeType: 'text/plain', body: { data: toB64Url('plain body') } },
              { mimeType: 'text/html', body: { data: toB64Url('<b>html</b>') } },
            ],
          },
        ],
      },
    });
    expect(email).toEqual({ subject: 'Booking confirmed', from: 'hotel@example.com', text: 'plain body', html: '<b>html</b>' });
  });

  it('scans, skipping already-processed messages', async () => {
    const fetched: string[] = [];
    const request = async (url: string): Promise<any> => {
      if (url.includes('/messages?')) return { messages: [{ id: 'old' }, { id: 'new' }] };
      const id = url.split('/messages/')[1].split('?')[0];
      fetched.push(id);
      return {
        id,
        internalDate: '1800000000000',
        payload: {
          headers: [{ name: 'Subject', value: 'Your stay' }],
          mimeType: 'text/html',
          body: { data: toB64Url(hotelEmailHtml) },
        },
      };
    };
    const res = await scanGmail(request as any, { skipIds: new Set(['old']) });
    expect(fetched).toEqual(['new']);
    expect(res.scannedMessageIds).toEqual(['new']);
    expect(res.reservations).toHaveLength(1);
    expect(res.reservations[0].source?.messageId).toBe('new');
  });
});

describe('calendar mapping', () => {
  const demo = demoReservations('2027-03-01');
  const byId = (id: string) => demo.find((r) => r.id === id)!;

  it('produces valid, stable Google event ids', () => {
    const id = eventId('anything');
    expect(id).toMatch(/^[0-9a-v]{5,1024}$/);
    expect(eventId('anything')).toBe(id);
    expect(eventId('other')).not.toBe(id);
  });

  it('maps lodging to an all-day block ending on checkout day', () => {
    const [ev] = toEvents(byId('demo_hotel_lisbon'), 'Europe/Lisbon');
    expect(ev).toMatchObject({
      summary: '🏨 Memmo Alfama',
      start: { date: '2027-03-16' },
      end: { date: '2027-03-19' },
      transparency: 'transparent',
    });
    expect(ev.description).toContain('Confirmation: 4821-993');
  });

  it('maps flights to timed events in the given zone', () => {
    const [ev] = toEvents(byId('demo_flight_out'), 'America/New_York');
    expect(ev.start).toEqual({ dateTime: '2027-03-15T21:40:00', timeZone: 'America/New_York' });
    expect(ev.end).toEqual({ dateTime: '2027-03-16T09:35:00', timeZone: 'America/New_York' });
  });

  it('uses explicit offsets when the email provided them', () => {
    const [ev] = toEvents(
      { ...byId('demo_dinner'), start: { local: '2027-03-17T20:00', offset: '+00:00' } },
      'America/New_York',
    );
    expect(ev.start).toEqual({ dateTime: '2027-03-17T20:00:00+00:00' });
    expect(ev.end).toEqual({ dateTime: '2027-03-17T21:30:00+00:00' }); // default 90 min
  });

  it('splits car rentals into pick-up and return events', () => {
    expect(toEvents(byId('demo_car'), 'UTC').map((e) => e.summary)).toEqual([
      '🚗 Pick up: Sixt · VW Golf',
      '🚗 Return: Sixt · VW Golf',
    ]);
  });
});

describe('syncCalendar', () => {
  it('creates the calendar, upserts events, and deletes stale ones', async () => {
    const calls: string[] = [];
    const existing = new Set<string>();
    const fakeFetch = (async (url: string, init: any) => {
      const method = init?.method ?? 'GET';
      calls.push(`${method} ${url.replace('https://www.googleapis.com/calendar/v3', '')}`);
      const json = (status: number, body: unknown = {}) =>
        ({ ok: status < 300, status, statusText: '', json: async () => body, text: async () => JSON.stringify(body) }) as Response;
      if (method === 'POST' && url.endsWith('/calendars')) return json(200, { id: 'cal1' });
      if (method === 'PUT') {
        const id = url.split('/').pop()!;
        return existing.has(id) ? json(200) : json(404, { error: { message: 'Not Found' } });
      }
      if (method === 'POST') {
        existing.add(JSON.parse(init.body).id);
        return json(200);
      }
      if (method === 'DELETE') return json(204);
      if (method === 'GET' && url.endsWith('/calendars/cal1')) return json(200, { id: 'cal1' });
      return json(404);
    }) as unknown as typeof fetch;

    const request = googleClient(async () => 'token', fakeFetch);
    const demo = demoReservations('2027-03-01');
    const first = await syncCalendar(request, demo, { previousEventIds: [], timeZone: 'UTC' });
    expect(first.calendarId).toBe('cal1');
    expect(first.created).toBe(first.eventIds.length);
    expect(first.updated).toBe(0);

    calls.length = 0;
    const second = await syncCalendar(request, demo.slice(1), {
      calendarId: 'cal1',
      previousEventIds: first.eventIds,
      timeZone: 'UTC',
    });
    expect(second.created).toBe(0);
    expect(second.updated).toBe(first.eventIds.length - 1);
    expect(second.deleted).toBe(1);
    expect(calls[0]).toBe('GET /calendars/cal1');
    expect(calls.filter((c) => c.startsWith('DELETE'))).toHaveLength(1);
  });
});
