import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { KindStyle, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { daysBetween, formatRange, today } from '@/lib/dates';
import type { Trip } from '@/lib/types';
import { useStore } from '@/state/store';

export default function TripsScreen() {
  const { trips, dispatch, selectedTrip } = useStore();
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
      {!trips.length ? (
        <View style={{ gap: Spacing.three }}>
          <ThemedText themeColor="textSecondary">
            Trips appear here automatically once confirmations are imported from Gmail.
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
  const { state } = useStore();
  const items = trip.reservationIds.map((id) => state.reservations[id]).filter(Boolean);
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

const styles = StyleSheet.create({
  section: { letterSpacing: 0.6, marginTop: Spacing.two },
  card: { borderRadius: 18, padding: Spacing.three, gap: Spacing.one, borderWidth: 2 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 20, lineHeight: 26, fontWeight: '700', flexShrink: 1 },
  kinds: { flexDirection: 'row', gap: Spacing.two, alignItems: 'center', marginTop: Spacing.one },
});
