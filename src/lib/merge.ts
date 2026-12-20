import { mergePeople } from '@/lib/people';
import type { Reservation } from '@/lib/types';

/**
 * Merge newly parsed reservations into the existing set.
 * - Same id: the one from the newer email wins (handles changed bookings),
 *   but structured data is never replaced by a heuristic guess, and manual
 *   edits are never overwritten.
 * - Ids the user dismissed stay dismissed.
 */
export function mergeReservations(
  existing: Record<string, Reservation>,
  incoming: Reservation[],
  dismissed: Set<string> = new Set(),
): { next: Record<string, Reservation>; added: number; updated: number } {
  const next = { ...existing };
  let added = 0;
  let updated = 0;
  for (const r of incoming) {
    if (dismissed.has(r.id)) continue;
    const prev = next[r.id];
    if (!prev) {
      next[r.id] = r;
      added++;
      continue;
    }
    if (prev.confidence === 'manual') continue;
    if (prev.confidence === 'structured' && r.confidence === 'heuristic') continue;
    const prevAt = prev.source?.receivedAt ?? '';
    const newAt = r.source?.receivedAt ?? '';
    // Airlines often send one email per passenger for the same booking: keep everyone.
    const travelers = prev.travelers?.length && r.travelers?.length ? mergePeople(prev.travelers, r.travelers) : undefined;
    if (newAt >= prevAt || (prev.confidence === 'heuristic' && r.confidence === 'structured')) {
      next[r.id] = travelers ? { ...r, travelers } : r;
      updated++;
    } else if (travelers && travelers.length > prev.travelers!.length) {
      next[r.id] = { ...prev, travelers };
      updated++;
    }
  }
  return { next, added, updated };
}
