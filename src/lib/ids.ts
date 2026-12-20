/**
 * Deterministic ids so re-scanning the inbox (or receiving an updated
 * confirmation) updates an existing reservation instead of duplicating it.
 */
export function reservationId(kind: string, ...parts: (string | undefined)[]): string {
  const key = [kind, ...parts.map((p) => (p ?? '').toLowerCase().replace(/\s+/g, ''))].join('|');
  return `${kind}_${hash(key)}`;
}

/** FNV-1a 32-bit, base36. Not cryptographic; just stable and short. */
export function hash(input: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}
