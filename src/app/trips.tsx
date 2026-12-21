import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, Share, StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { KindStyle, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { Alert } from '@/lib/alert';
import { daysBetween, formatDay, datePart, formatRange, today } from '@/lib/dates';
import type { InboxItem } from '@/lib/inbox';
import type { Trip } from '@/lib/types';
import { useGoogle } from '@/state/google';
import { useShared } from '@/state/shared';
import { useStore } from '@/state/store';

export default function TripsScreen() {
  const { trips, dispatch, selectedTrip, inbox, shared } = useStore();
  const params = useLocalSearchParams<{ join?: string; code?: string }>();
  const todayDate = today();
  const upcoming = trips.filter((t) => t.endDate >= todayDate);
  const past = trips.filter((t) => t.endDate < todayDate).reverse();

  const open = (t: Trip) => {
    dispatch({ type: 'selectTrip', tripId: t.id });
    router.navigate('/');
  };

  return (
    <Screen>
      <ThemedText type="subtitle">Trips</ThemedText>
      {params.join && params.code ? <JoinCard tripId={params.join} code={params.code} /> : null}
      {inbox.length ? <Inbox items={inbox} /> : null}
      {!trips.length ? (
        <View style={{ gap: Spacing.three }}>
          <ThemedText themeColor="textSecondary">
            {shared
              ? 'Bookings found in your Gmail appear above. Add one to start a trip, or open an invite link from a friend.'
              : 'Trips appear here automatically once confirmations are imported from Gmail.'}
          </ThemedText>
          <Button title="Go to settings" variant="secondary" onPress={() => router.navigate('/settings')} />
        </View>
      ) : null}
      {upcoming.length ? <Section title="Upcoming" /> : null}
      {upcoming.map((t) => (
        <TripCard key={t.id} trip={t} todayDate={todayDate} selected={t.id === selectedTrip?.id} onPress={() => open(t)} />
      ))}
      {past.length ? <Section title="Past" /> : null}
      {past.map((t) => (
        <TripCard key={t.id} trip={t} todayDate={todayDate} selected={t.id === selectedTrip?.id} onPress={() => open(t)} />
      ))}
    </Screen>
  );
}

/** Share sheet where there is one; in a browser without it, copy the link instead. */
async function shareInvite(message: string) {
  if (Platform.OS === 'web' && typeof navigator !== 'undefined' && !navigator.share) {
    try {
      await navigator.clipboard.writeText(message);
      window.alert('Invite link copied. Paste it in a message to whoever you’re inviting.');
    } catch {
      window.prompt('Copy this invite link:', message);
    }
    return;
  }
  await Share.share({ message }).catch(() => {});
}

function Section({ title }: { title: string }) {
  return (
    <ThemedText type="smallBold" themeColor="textSecondary" style={styles.section}>
      {title.toUpperCase()}
    </ThemedText>
  );
}

function TripCard({
  trip,
  todayDate,
  selected,
  onPress,
}: {
  trip: Trip;
  todayDate: string;
  selected: boolean;
  onPress: () => void;
}) {
  const theme = useTheme();
  const { reservations } = useStore();
  const shared = useShared();
  const group = shared.trips.find((t) => t.id === trip.id);
  const others = group?.members.filter((m) => m.uid !== shared.user?.uid) ?? [];
  const items = trip.reservationIds.map((id) => reservations[id]).filter(Boolean);
  const nights = daysBetween(trip.startDate, trip.endDate);
  const ongoing = trip.startDate <= todayDate && todayDate <= trip.endDate;
  const until = daysBetween(todayDate, trip.startDate);
  const needsReview = items.some((r) => r.confidence === 'heuristic');
  const kinds = [...new Set(items.map((r) => r.kind))];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.backgroundElement,
          borderColor: selected ? theme.accent : 'transparent',
          opacity: pressed ? 0.85 : 1,
        },
      ]}>
      <View style={styles.cardTop}>
        <ThemedText style={styles.name}>{trip.name}</ThemedText>
        {ongoing ? (
          <ThemedText type="smallBold" style={{ color: theme.accent }}>
            NOW
          </ThemedText>
        ) : until > 0 ? (
          <ThemedText type="small" themeColor="textSecondary">
            in {until}d
          </ThemedText>
        ) : null}
      </View>
      <ThemedText type="small" themeColor="textSecondary">
        {formatRange(trip.startDate, trip.endDate)} · {nights} {nights === 1 ? 'night' : 'nights'} · {items.length}{' '}
        {items.length === 1 ? 'item' : 'items'}
      </ThemedText>
      {group ? (
        <View style={styles.shareRow}>
          <ThemedText type="small" style={{ color: theme.accent, flexShrink: 1 }}>
            {others.length ? `Shared with ${others.map((m) => m.name.split(' ')[0]).join(', ')}` : 'Only you so far'}
            {group.pendingWrites ? ' · syncing' : ''}
          </ThemedText>
          <Pressable
            accessibilityRole="button"
            hitSlop={8}
            onPress={() => {
              const link = shared.inviteLink(trip.id);
              if (link) void shareInvite(`Join “${trip.name}” on Phantom: ${link}`);
            }}>
            <ThemedText type="smallBold" style={{ color: theme.accent }}>
              Invite
            </ThemedText>
          </Pressable>
        </View>
      ) : null}
      <View style={styles.kinds}>
        {kinds.map((k) => (
          <ThemedText key={k} style={{ fontSize: 16 }}>
            {KindStyle[k].icon}
          </ThemedText>
        ))}
        {needsReview ? (
          <ThemedText type="small" style={{ color: theme.warning, marginLeft: 'auto' }}>
            Needs review
          </ThemedText>
        ) : null}
      </View>
    </Pressable>
  );
}

/** Bookings found in your Gmail, waiting for you to put them on a trip. Only you see these. */
function Inbox({ items }: { items: InboxItem[] }) {
  const theme = useTheme();
  const { dispatch } = useStore();
  const shared = useShared();
  return (
    <View style={[styles.card, { backgroundColor: theme.backgroundElement, borderColor: 'transparent', gap: Spacing.two }]}>
      <ThemedText type="smallBold">From your Gmail · {items.length}</ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        Nothing goes on a trip until you add it, and only you see these.
      </ThemedText>
      {items.map(({ reservation: r, trip }) => (
        <View key={r.id} style={styles.inboxRow}>
          <ThemedText style={{ fontSize: 16 }}>{KindStyle[r.kind].icon}</ThemedText>
          <View style={{ flex: 1, gap: 2 }}>
            <ThemedText style={{ fontWeight: '600' }}>{r.title}</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {formatDay(datePart(r.start.local))}
              {r.provider ? ` · ${r.provider}` : ''}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.accent }}>
              {trip ? `Looks like part of ${trip.name}` : 'Not part of any trip yet'}
            </ThemedText>
            <View style={styles.inboxActions}>
              <Button
                title={trip ? 'Add to trip' : 'Start a trip'}
                onPress={() =>
                  shared
                    .addToTrip(r, trip?.id)
                    .then((id) => dispatch({ type: 'selectTrip', tripId: id }))
                    .catch((e: Error) => Alert.alert('Couldn’t add it', e.message))
                }
              />
              <Button title="Dismiss" variant="secondary" onPress={() => dispatch({ type: 'remove', id: r.id })} />
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}

/** Shown when the app is opened from an invite link. */
function JoinCard({ tripId, code }: { tripId: string; code: string }) {
  const theme = useTheme();
  const shared = useShared();
  const google = useGoogle();
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  if (done || shared.trips.some((t) => t.id === tripId)) return null;
  return (
    <View style={[styles.card, { backgroundColor: theme.accentSoft, borderColor: 'transparent', gap: Spacing.two }]}>
      <ThemedText type="smallBold">You’ve been invited to a trip</ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {shared.user
          ? 'Join to see its itinerary and add your own bookings. Everyone on the trip will see your name.'
          : 'Sign in with Google to join. Phantom uses your name so the others know who’s on the trip.'}
      </ThemedText>
      {shared.user ? (
        <View style={styles.inboxActions}>
          <Button
            title="Join trip"
            loading={busy}
            onPress={() => {
              setBusy(true);
              shared
                .join(tripId, code)
                .then(() => setDone(true))
                .catch(() => Alert.alert('Couldn’t join', 'The invite may have expired. Ask for a new link, and check you’re online.'))
                .finally(() => setBusy(false));
            }}
          />
          <Button title="Not now" variant="secondary" onPress={() => router.setParams({ join: undefined, code: undefined })} />
        </View>
      ) : (
        <Button
          title="Sign in with Google"
          loading={busy}
          onPress={() => {
            setBusy(true);
            google
              .signInToShare()
              .catch((e: Error) => Alert.alert('Couldn’t sign in', e.message))
              .finally(() => setBusy(false));
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  shareRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: Spacing.two },
  inboxRow: { flexDirection: 'row', gap: Spacing.two, alignItems: 'flex-start', paddingTop: Spacing.two },
  inboxActions: { flexDirection: 'row', gap: Spacing.two, marginTop: Spacing.one, flexWrap: 'wrap' },
  section: { letterSpacing: 0.6, marginTop: Spacing.two },
  card: { borderRadius: 18, padding: Spacing.three, gap: Spacing.one, borderWidth: 2 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 20, lineHeight: 26, fontWeight: '700', flexShrink: 1 },
  kinds: { flexDirection: 'row', gap: Spacing.two, alignItems: 'center', marginTop: Spacing.one },
});
