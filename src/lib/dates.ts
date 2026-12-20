/**
 * Small helpers for "local wall-clock" date strings. All arithmetic is done in
 * UTC on the date part only, so device time zone never shifts a trip's days.
 */

export function datePart(local: string): string {
  return local.slice(0, 10);
}

/** "HH:mm" or undefined when the value is date-only. */
export function timePart(local: string): string | undefined {
  return local.length >= 16 ? local.slice(11, 16) : undefined;
}

function toUTC(date: string): number {
  const [y, m, d] = date.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

function fromUTC(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

export function addDays(date: string, days: number): string {
  return fromUTC(toUTC(date) + days * 86_400_000);
}

export function daysBetween(from: string, to: string): number {
  return Math.round((toUTC(to) - toUTC(from)) / 86_400_000);
}

export function eachDate(from: string, to: string): string[] {
  const out: string[] = [];
  for (let d = from; d <= to; d = addDays(d, 1)) out.push(d);
  return out;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Sat, Mar 14" */
export function formatDay(date: string): string {
  const ms = toUTC(date);
  const d = new Date(ms);
  return `${WEEKDAYS[d.getUTCDay()]}, ${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
}

/** "Mar 14 – 21, 2027" or "Mar 28 – Apr 3, 2027" */
export function formatRange(from: string, to: string): string {
  const a = new Date(toUTC(from));
  const b = new Date(toUTC(to));
  const am = MONTHS[a.getUTCMonth()];
  const bm = MONTHS[b.getUTCMonth()];
  const year = b.getUTCFullYear();
  if (from === to) return `${am} ${a.getUTCDate()}, ${year}`;
  if (a.getUTCFullYear() !== year) {
    return `${am} ${a.getUTCDate()}, ${a.getUTCFullYear()} – ${bm} ${b.getUTCDate()}, ${year}`;
  }
  if (am === bm) return `${am} ${a.getUTCDate()} – ${b.getUTCDate()}, ${year}`;
  return `${am} ${a.getUTCDate()} – ${bm} ${b.getUTCDate()}, ${year}`;
}

/** "15:30" -> "3:30 PM" */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, '0')} ${suffix}`;
}

/** Today's date in the device's zone, "YYYY-MM-DD". */
export function today(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const MONTH_INDEX: Record<string, number> = {
  jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
  jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12,
};

function monthNumber(word: string): number | undefined {
  const w = word.toLowerCase();
  return MONTH_INDEX[w.slice(0, 4)] ?? MONTH_INDEX[w.slice(0, 3)];
}

/**
 * Parse an ISO 8601 timestamp into a LocalTime, keeping the wall-clock part
 * exactly as written (the offset in schema.org markup is the venue's offset).
 */
export function parseIsoLocal(value: string): { local: string; offset?: string } | undefined {
  const m = value
    .trim()
    .match(/^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}:\d{2})(?::\d{2}(?:\.\d+)?)?)?\s*(Z|[+-]\d{2}:?\d{2})?$/);
  if (!m) return undefined;
  const [, date, time, tz] = m;
  const local = time ? `${date}T${time}` : date;
  let offset: string | undefined;
  if (tz === 'Z') offset = '+00:00';
  else if (tz) offset = tz.includes(':') ? tz : `${tz.slice(0, 3)}:${tz.slice(3)}`;
  return { local, offset };
}

/**
 * Best-effort parse of human dates found in email text, e.g.
 * "March 14, 2027", "14 Mar 2027", "Sat, Mar 14, 2027 3:30 PM", "2027-03-14".
 * Returns a local wall-clock string or undefined.
 */
export function parseHumanDate(text: string): string | undefined {
  const iso = text.match(/\b(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}:\d{2}))?/);
  let date: string | undefined;
  if (iso) {
    date = iso[1];
    if (iso[2]) return `${date}T${iso[2]}`;
  }

  if (!date) {
    const mdy = [...text.matchAll(/\b([A-Za-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})\b/g)].find(
      (m) => monthNumber(m[1]),
    );
    const dmy = [...text.matchAll(/\b(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3,9})\.?,?\s+(\d{4})\b/g)].find(
      (m) => monthNumber(m[2]),
    );
    let y: number | undefined, mo: number | undefined, d: number | undefined;
    if (mdy && (!dmy || mdy.index! <= dmy.index!)) {
      [mo, d, y] = [monthNumber(mdy[1]), Number(mdy[2]), Number(mdy[3])];
    } else if (dmy) {
      [mo, d, y] = [monthNumber(dmy[2]), Number(dmy[1]), Number(dmy[3])];
    }
    if (y && mo && d && d <= 31) {
      date = `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    }
  }
  if (!date) return undefined;

  const t = text.match(/\b(\d{1,2}):(\d{2})\s*([AaPp]\.?[Mm]\.?)?/);
  if (t) {
    let h = Number(t[1]);
    const min = t[2];
    const ampm = t[3]?.toLowerCase().replace(/\./g, '');
    if (ampm === 'pm' && h < 12) h += 12;
    if (ampm === 'am' && h === 12) h = 0;
    if (h < 24) return `${date}T${String(h).padStart(2, '0')}:${min}`;
  }
  return date;
}
