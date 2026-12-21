import { redirectSystemPath } from '@/app/+native-intent';
import { inviteLink, makeCode, parseInvite } from '@/lib/sync/trip-store';

describe('invite links', () => {
  it('round-trips a trip id and code', () => {
    const link = inviteLink({ id: 't_abc', joinCode: 'k3j9x2pq7m' });
    expect(link).toBe('phantom://join?join=t_abc&code=k3j9x2pq7m');
    expect(parseInvite(link)).toEqual({ tripId: 't_abc', code: 'k3j9x2pq7m' });
    expect(parseInvite('Join “Vietnam” on Phantom: phantom://join?trip=t_abc&code=k3j9x2pq7m')).toEqual({ tripId: 't_abc', code: 'k3j9x2pq7m' });
    expect(parseInvite('phantom://trips')).toBeNull();
  });

  it('makes web links that open the Trips tab on any phone', () => {
    const link = inviteLink({ id: 't_abc', joinCode: 'k3j9x2pq7m' }, 'https://example.github.io/phantom/');
    expect(link).toBe('https://example.github.io/phantom/trips?join=t_abc&code=k3j9x2pq7m');
    expect(parseInvite(link)).toEqual({ tripId: 't_abc', code: 'k3j9x2pq7m' });
  });

  it('opens the Trips tab with the invite when the app is launched from one', () => {
    expect(redirectSystemPath({ path: 'phantom://join?trip=t_abc&code=k3j9x2pq7m', initial: true })).toBe('/trips?join=t_abc&code=k3j9x2pq7m');
    expect(redirectSystemPath({ path: '/join?trip=t_abc&code=k3j9x2pq7m', initial: false })).toBe('/trips?join=t_abc&code=k3j9x2pq7m');
    expect(redirectSystemPath({ path: '/settings', initial: false })).toBe('/settings');
  });

  it('makes codes from the given random bytes, avoiding look-alike characters', () => {
    const code = makeCode((n) => Uint8Array.from({ length: n }, (_, i) => i * 37));
    expect(code).toHaveLength(10);
    expect(code).toMatch(/^[a-hjkmnp-z2-9]+$/);
  });
});
