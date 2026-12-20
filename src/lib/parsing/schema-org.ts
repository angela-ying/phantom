/**
 * Extracts reservations from schema.org JSON-LD embedded in confirmation
 * emails. Most airlines, hotel chains, OTAs (Booking.com, Expedia, Airbnb),
 * OpenTable and Ticketmaster embed this markup — it's what powers Gmail's own
 * trip cards — so it is by far the most reliable source.
 *
 * Spec: https://developers.google.com/gmail/markup/reference
 */

import { personName } from '@/lib/people';
import { parseIsoLocal } from '@/lib/dates';
import { reservationId } from '@/lib/ids';
import type { EmailSource, LocalTime, Place, Reservation } from '@/lib/types';

type Json = Record<string, any>;

/** Pull every JSON-LD block out of an HTML string. */
export function extractJsonLd(html: string): Json[] {
  const out: Json[] = [];
  const re = /<script[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  for (const m of html.matchAll(re)) {
    const raw = decodeEntities(m[1].trim());
    try {
      flatten(JSON.parse(raw), out);
    } catch {
      // Malformed markup is common; skip the block.
    }
  }
  return out;
}

function flatten(node: unknown, out: Json[]) {
  if (Array.isArray(node)) node.forEach((n) => flatten(n, out));
  else if (node && typeof node === 'object') {
    const obj = node as Json;
    if (Array.isArray(obj['@graph'])) flatten(obj['@graph'], out);
    else out.push(obj);
  }
}

function decodeEntities(s: string): string {
  return s
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function typeOf(node: Json | undefined): string {
  const t = node?.['@type'];
  const s = Array.isArray(t) ? t[0] : t;
  return typeof s === 'string' ? s.replace(/^https?:\/\/schema\.org\//, '') : '';
}

function str(v: unknown): string | undefined {
  if (typeof v === 'string') return v.trim() || undefined;
  if (typeof v === 'number') return String(v);
  if (v && typeof v === 'object' && 'name' in (v as Json)) return str((v as Json).name);
  return undefined;
}

function time(v: unknown): LocalTime | undefined {
  const s = str(v);
  if (!s) return undefined;
  const parsed = parseIsoLocal(s);
  return parsed ? { local: parsed.local, offset: parsed.offset } : undefined;
}

function address(v: unknown): Pick<Place, 'address' | 'city'> {
  if (typeof v === 'string') return { address: v };
  if (!v || typeof v !== 'object') return {};
  const a = v as Json;
  const parts = [a.streetAddress, a.addressLocality, a.addressRegion, a.postalCode, str(a.addressCountry)]
    .map(str)
    .filter(Boolean);
  return { address: parts.join(', ') || undefined, city: str(a.addressLocality) };
}

function place(v: unknown): Place {
  if (!v || typeof v !== 'object') return { name: str(v) };
  const p = v as Json;
  return { name: str(p.name), code: str(p.iataCode), ...address(p.address) };
}

/** Convert all reservations found in an email's HTML. */
/** Passenger names from `underName` (a Person or a list of them). */
function travelersOf(node: Json): string[] | undefined {
  const raw = Array.isArray(node.underName) ? node.underName : node.underName ? [node.underName] : [];
  const names = raw.map((p: unknown) => str((p as Json)?.name) ?? str(p)).filter((n: string | undefined): n is string => !!n).map(personName);
  return names.length ? names : undefined;
}

export function parseSchemaOrg(html: string, source?: EmailSource): Reservation[] {
  const out: Reservation[] = [];
  for (const node of extractJsonLd(html)) {
    const r = toReservation(node, source);
    if (r) out.push(r);
  }
  return out;
}

export function toReservation(node: Json, source?: EmailSource): Reservation | undefined {
  const type = typeOf(node);
  const status = str(node.reservationStatus) ?? '';
  if (/Cancelled/i.test(status)) return undefined;

  const confirmation = str(node.reservationNumber) ?? str(node.confirmationNumber);
  const base = { confirmation, source, confidence: 'structured' as const };
  const ref = node.reservationFor ?? {};

  switch (type) {
    case 'FlightReservation': {
      const airline = str(ref.airline?.name) ?? str(ref.airline);
      const iata = str(ref.airline?.iataCode);
      const num = str(ref.flightNumber);
      const flightNumber = num ? `${iata && !num.startsWith(iata) ? iata : ''}${num}` : undefined;
      const departure = place(ref.departureAirport);
      const arrival = place(ref.arrivalAirport);
      const start = time(ref.departureTime);
      if (!start) return undefined;
      const from = departure.code ?? departure.city ?? departure.name ?? '';
      const to = arrival.code ?? arrival.city ?? arrival.name ?? '';
      return {
        ...base,
        id: reservationId('flight', confirmation, flightNumber, start.local),
        kind: 'flight',
        title: `${flightNumber ?? airline ?? 'Flight'} ${from} → ${to}`.trim(),
        start,
        end: time(ref.arrivalTime),
        provider: airline,
        airline,
        flightNumber,
        departure,
        arrival,
        seat: str(node.airplaneSeat),
        travelers: travelersOf(node),
      };
    }
    case 'LodgingReservation': {
      const start = time(node.checkinDate ?? node.checkinTime);
      const end = time(node.checkoutDate ?? node.checkoutTime);
      if (!start || !end) return undefined;
      const p = place(ref);
      return {
        ...base,
        id: reservationId('lodging', ...(confirmation ? [confirmation] : [p.name, start.local])),
        kind: 'lodging',
        title: p.name ?? 'Lodging',
        start,
        end,
        provider: str(node.provider) ?? str(node.broker),
        place: p,
      };
    }
    case 'RentalCarReservation': {
      const start = time(node.pickupTime);
      if (!start) return undefined;
      const company = str(ref.rentalCompany) ?? str(node.provider);
      return {
        ...base,
        id: reservationId('car', ...(confirmation ? [confirmation] : [company, start.local])),
        kind: 'car',
        title: `${company ?? 'Rental car'}${str(ref.name) ? ` · ${str(ref.name)}` : ''}`,
        start,
        end: time(node.dropoffTime),
        provider: company,
        pickup: place(node.pickupLocation),
        dropoff: node.dropoffLocation ? place(node.dropoffLocation) : undefined,
      };
    }
    case 'TrainReservation':
    case 'BusReservation': {
      const start = time(ref.departureTime);
      if (!start) return undefined;
      const departure = place(ref.departureStation ?? ref.departureBusStop);
      const arrival = place(ref.arrivalStation ?? ref.arrivalBusStop);
      const trainNumber = str(ref.trainNumber) ?? str(ref.busNumber);
      return {
        ...base,
        id: reservationId('train', confirmation, trainNumber, start.local),
        kind: 'train',
        title: `${trainNumber ? `${trainNumber} ` : ''}${departure.name ?? ''} → ${arrival.name ?? ''}`.trim(),
        start,
        end: time(ref.arrivalTime),
        provider: str(ref.provider) ?? str(node.provider),
        departure,
        arrival,
        trainNumber,
      };
    }
    case 'FoodEstablishmentReservation': {
      const start = time(node.startTime);
      if (!start) return undefined;
      const p = place(ref);
      const party = str(node.partySize);
      return {
        ...base,
        id: reservationId('restaurant', ...(confirmation ? [confirmation] : [p.name, start.local])),
        kind: 'restaurant',
        title: p.name ?? 'Restaurant',
        start,
        end: time(node.endTime),
        notes: party ? `Party of ${party}` : undefined,
        place: p,
      };
    }
    case 'EventReservation':
    case 'Reservation': {
      const start = time(ref.startDate ?? node.startTime);
      if (!start) return undefined;
      const venue = place(ref.location);
      const title = str(ref.name) ?? venue.name ?? 'Activity';
      return {
        ...base,
        id: reservationId('activity', ...(confirmation ? [confirmation] : [title, start.local])),
        kind: 'activity',
        title,
        start,
        end: time(ref.endDate ?? node.endTime),
        provider: str(node.provider),
        place: venue,
      };
    }
    default:
      return undefined;
  }
}
