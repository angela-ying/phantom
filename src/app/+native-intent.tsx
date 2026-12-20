import { parseInvite } from '@/lib/sync/trip-store';

/** Invite links (phantom://join?trip=…&code=…) open the Trips tab, which asks before joining. */
export function redirectSystemPath({ path }: { path: string; initial: boolean }): string {
  try {
    if (/(^|\/)join\b/.test(path)) {
      const invite = parseInvite(path);
      if (invite) return `/trips?join=${encodeURIComponent(invite.tripId)}&code=${encodeURIComponent(invite.code)}`;
    }
  } catch {
    // Fall through to the normal route.
  }
  return path;
}
