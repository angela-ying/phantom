import type { Reservation } from './types';

const TITLES = /^(mr|mrs|ms|miss|mstr|dr|prof|mx)\.?$/i;
const cap = (w: string) => (w === w.toUpperCase() || w === w.toLowerCase() ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : w);

/** "SMITH/MARY MRS" or "MARY SMITH" → "Mary Smith". */
export function personName(raw: string): string {
  let s = raw.trim().replace(/\s+/g, ' ');
  const slash = s.match(/^([^/]+)\/(.+)$/);
  if (slash) s = `${slash[2]} ${slash[1]}`;
  return s.split(' ').filter((w) => !TITLES.test(w)).map((w) => w.split('-').map(cap).join('-')).join(' ');
}

const same = (a: string, b: string) => a.localeCompare(b, undefined, { sensitivity: 'base' }) === 0;

export function mergePeople(a: string[], b: string[]): string[] {
  const out = [...a];
  for (const n of b) if (!out.some((x) => same(x, n))) out.push(n);
  return out;
}

/** Everyone named on any booking in the trip, in order of first appearance. */
export function tripPeople(items: Reservation[]): string[] {
  return items.reduce<string[]>((acc, r) => mergePeople(acc, r.travelers ?? []), []);
}

/** A booking with no travellers named is for everyone. */
export function isFor(r: Reservation, person: string): boolean {
  return !r.travelers?.length || r.travelers.some((t) => same(t, person));
}

export const firstName = (name: string) => name.split(' ')[0];

/** "Mei & David", "Mei, David & Sam"; "Everyone" when it covers the whole group. */
export function peopleLabel(names: string[], everyone: string[] = []): string {
  if (!names.length || (everyone.length > 1 && everyone.every((p) => names.some((n) => same(n, p))))) return 'Everyone';
  const f = names.map(firstName);
  return f.length === 1 ? f[0] : `${f.slice(0, -1).join(', ')} & ${f[f.length - 1]}`;
}
