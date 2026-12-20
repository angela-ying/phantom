/**
 * Fallback extraction for confirmation emails that don't carry schema.org
 * markup. It is deliberately conservative: it only emits a reservation when it
 * finds a type and a date, and marks it `heuristic` so the UI can flag it for
 * review. For broad coverage, plug an LLM extractor in behind a backend (see
 * README → "Improving extraction").
 */

import { parseHumanDate } from '@/lib/dates';
import { reservationId } from '@/lib/ids';
import type { EmailSource, Reservation } from '@/lib/types';

export interface PlainEmail {
  subject: string;
  from: string;
  text: string;
}

const CONFIRMATION_RE =
  /\b(?:confirmation|booking|reservation|record locator|itinerary)\s*(?:number|code|no\.?|#|id)?\s*(?:is)?\s*[:#]?\s*([A-Z0-9]{5,12})\b/gi;
const ROUTE_RE = /\b([A-Z]{3})\s*(?:→|->|–|-|to)\s*([A-Z]{3})\b/;
const FLIGHT_NO_RE = /\bflight\s*(?:number|no\.?|#)?\s*:?\s*([A-Z0-9]{2})\s?(\d{1,4})\b/i;

const HOTEL_SENDERS = /marriott|hilton|hyatt|ihg|accor|airbnb|booking\.com|expedia|hotels\.com|vrbo/i;
const FOOD_SENDERS = /opentable|resy|tock|sevenrooms/i;
const CAR_SENDERS = /hertz|avis|enterprise|sixt|budget|national|alamo|europcar|turo/i;

function confirmationOf(text: string): string | undefined {
  for (const m of text.matchAll(CONFIRMATION_RE)) {
    // Require a digit or all-caps so ordinary words ("confirmation") don't match.
    if (/\d/.test(m[1]) || m[1] === m[1].toUpperCase()) return m[1].toUpperCase();
  }
  return undefined;
}

/** Text that follows a label, e.g. "Check-in: Sat, Mar 14, 2027 from 3:00 PM". */
function dateAfter(text: string, label: RegExp): string | undefined {
  const m = text.match(new RegExp(`${label.source}\\s*:?\\s*([^\\n]{0,80})`, 'i'));
  return m ? parseHumanDate(m[1]) : undefined;
}

/** "Your reservation at Hotel Lisboa is confirmed" -> "Hotel Lisboa". */
function nameFromSubject(subject: string): string | undefined {
  const m =
    subject.match(/\b(?:at|for)\s+(.+?)(?:\s+(?:is|has been|on|for)\b|[!.,|–-]|$)/i) ??
    subject.match(/[–|:-]\s*(.+)$/);
  return m?.[1]?.trim() || undefined;
}

function looksLikeConfirmation(subject: string): boolean {
  return /confirm|itinerary|booking|reservation|receipt|e-?ticket|your trip/i.test(subject);
}

export function parseHeuristic(email: PlainEmail, source?: EmailSource): Reservation[] {
  if (!looksLikeConfirmation(email.subject)) return [];
  const { subject, from, text } = email;
  const all = `${subject}\n${text}`;
  const confirmation = confirmationOf(all);
  const base = { confirmation, source, confidence: 'heuristic' as const };

  // Flights
  const route = all.match(ROUTE_RE);
  const flightNo = all.match(FLIGHT_NO_RE);
  if (route || (flightNo && /flight|airline|boarding/i.test(all))) {
    const start = dateAfter(all, /depart(?:s|ure|ing)?/) ?? parseHumanDate(all);
    if (start) {
      const flightNumber = flightNo ? `${flightNo[1]}${flightNo[2]}`.toUpperCase() : undefined;
      const [dep, arr] = route ? [route[1], route[2]] : ['', ''];
      return [
        {
          ...base,
          id: reservationId('flight', confirmation, flightNumber, start),
          kind: 'flight',
          title: `${flightNumber ?? 'Flight'}${route ? ` ${dep} → ${arr}` : ''}`,
          start: { local: start },
          end: (() => {
            const a = dateAfter(all, /arriv(?:es|al|ing)/);
            return a ? { local: a } : undefined;
          })(),
          flightNumber,
          departure: { code: dep || undefined },
          arrival: { code: arr || undefined },
        },
      ];
    }
  }

  // Lodging
  if (HOTEL_SENDERS.test(from) || /check[\s-]?in/i.test(all)) {
    const checkIn = dateAfter(all, /check[\s-]?in(?:\s+date)?/);
    const checkOut = dateAfter(all, /check[\s-]?out(?:\s+date)?/);
    if (checkIn && checkOut) {
      const name = nameFromSubject(subject) ?? 'Lodging';
      return [
        {
          ...base,
          id: reservationId('lodging', ...(confirmation ? [confirmation] : [name, checkIn])),
          kind: 'lodging',
          title: name,
          start: { local: checkIn },
          end: { local: checkOut },
          place: { name },
        },
      ];
    }
  }

  // Rental cars
  if (CAR_SENDERS.test(from) || /rental car|car rental/i.test(all)) {
    const pickup = dateAfter(all, /pick[\s-]?up/);
    if (pickup) {
      const dropoff = dateAfter(all, /(?:drop[\s-]?off|return)/);
      return [
        {
          ...base,
          id: reservationId('car', ...(confirmation ? [confirmation] : [from, pickup])),
          kind: 'car',
          title: 'Rental car',
          start: { local: pickup },
          end: dropoff ? { local: dropoff } : undefined,
          pickup: {},
        },
      ];
    }
  }

  // Restaurants
  if (FOOD_SENDERS.test(from) || /table for \d|party of \d/i.test(all)) {
    const start = parseHumanDate(all);
    if (start) {
      const name = nameFromSubject(subject) ?? 'Restaurant';
      return [
        {
          ...base,
          id: reservationId('restaurant', ...(confirmation ? [confirmation] : [name, start])),
          kind: 'restaurant',
          title: name,
          start: { local: start },
          place: { name },
        },
      ];
    }
  }

  return [];
}
