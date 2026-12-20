import { router } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View, type ScrollViewInstance } from 'react-native';

import { Button } from '@/components/button';
import { DayCard } from '@/components/day-card';
import { Screen } from '@/components/screen';
import { StatusBanner } from '@/components/status-banner';
import { ThemedText } from '@/components/themed-text';
import { KindStyle, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { daysBetween, formatRange, today } from '@/lib/dates';
import { buildTimeline } from '@/lib/timeline';
import type { Reservation, Trip } from '@/lib/types';
import { useGoogle } from '@/state/google';
import { useStore } from '@/state/store';

export default function TimelineScreen() {
  const { state, dispatch, trips, reservationList, selectedTrip } = useStore();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const dayOffsets = useRef<Record<string, number>>({});
  const scrolledFor = useRef<string | null>(null);
  const todayDate = today();

  const days = useMemo(
    () => (selectedTrip ? buildTimeline(selectedTrip, reservationList) : []),
    [selectedTrip, reservationList],
  );

  if (!state.hydrated) return <Screen>{null}</Screen>;
  if (!selectedTrip) return <EmptyState />;

  const tripItems = selectedTrip.reservationIds.map((id) => state.reservations[id]).filter(Boolean);
  const isOngoing = selectedTrip.startDate <= todayDate && todayDate <= selectedTrip.endDate;

  return (
    <Screen ref={scrollRef}>
      <StatusBanner />
      {trips.length > 1 ? (
        <TripChips trips={trips} selectedId={selectedTrip.id} onSelect={(id) => dispatch({ type: 'selectTrip', tripId: id })} />
      ) : null}
      <TripHeader
        trip={selectedTrip}
        items={tripItems}
        todayDate={todayDate}
        onRename={(name) => dispatch({ type: 'renameTrip', tripId: selectedTrip.id, name })}
      />
      {days.map((day, i) => (
        <View
          key={day.date}
          onLayout={(e) => {
            dayOffsets.current[day.date] = e.nativeEvent.layout.y;
            // Jump to today once per trip when the trip is underway.
            if (isOngoing && day.date === todayDate && scrolledFor.current !== selectedTrip.id) {
              scrolledFor.current = selectedTrip.id;
              scrollRef.current?.scrollTo({ y: Math.max(0, e.nativeEvent.layout.y - Spacing.three), animated: true });
            }
          }}>
          <DayCard
            day={day}
            dayNumber={i + 1}
            isToday={day.date === todayDate}
            isLastDay={i === days.length - 1}
            reservations={state.reservations}
            onRemove={(id) => dispatch({ type: 'remove', id })}
          />
        </View>
      ))}
    </Screen>
  );
}

function TripChips({ trips, selectedId, onSelect }: { trips: Trip[]; selectedId: string; onSelect: (id: string) => void }) {
  const theme = useTheme();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: Spacing.two }}>
      {trips.map((t) => {
        const selected = t.id === selectedId;
        return (
          <Pressable
            key={t.id}
            onPress={() => onSelect(t.id)}
            style={[styles.chip, { backgroundColor: selected ? theme.accent : theme.backgroundElement }]}>
            <ThemedText type="smallBold" style={{ color: selected ? '#fff' : theme.text }}>
              {t.name}
            </ThemedText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

function TripHeader({
  trip,
  items,
  todayDate,
  onRename,
}: {
  trip: Trip;
  items: Reservation[];
  todayDate: string;
  onRename: (name: string) => void;
}) {
  const theme = useTheme();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(trip.name);
  const nights = daysBetween(trip.startDate, trip.endDate);
  const until = daysBetween(todayDate, trip.startDate);
  const when =
    until > 1 ? `In ${until} days` : until === 1 ? 'Tomorrow' : todayDate <= trip.endDate ? 'Happening now' : 'Past trip';
  const counts = (['flight', 'lodging', 'train', 'car', 'activity', 'restaurant'] as const)
    .map((k) => [k, items.filter((r) => r.kind === k).length] as const)
    .filter(([, n]) => n > 0);

  return (
    <View style={{ gap: Spacing.one }}>
      <ThemedText type="smallBold" style={{ color: theme.accent }}>
        {when.toUpperCase()}
      </ThemedText>
      {editing ? (
        <TextInput
          autoFocus
          value={draft}
          onChangeText={setDraft}
          onBlur={() => {
            setEditing(false);
            if (draft.trim() && draft.trim() !== trip.name) onRename(draft.trim());
          }}
          onSubmitEditing={() => setEditing(false)}
          style={[styles.titleInput, { color: theme.text, borderColor: theme.border }]}
        />
      ) : (
        <Pressable
          onPress={() => {
            setDraft(trip.name);
            setEditing(true);
          }}
          accessibilityHint="Rename trip">
          <ThemedText type="subtitle">{trip.name}</ThemedText>
        </Pressable>
      )}
      <ThemedText themeColor="textSecondary">
        {formatRange(trip.startDate, trip.endDate)} · {nights} {nights === 1 ? 'night' : 'nights'}
      </ThemedText>
      <View style={styles.counts}>
        {counts.map(([k, n]) => (
          <ThemedText key={k} type="small" themeColor="textSecondary">
            {KindStyle[k].icon} {n}
          </ThemedText>
        ))}
      </View>
    </View>
  );
}

function EmptyState() {
  const { dispatch } = useStore();
  const { account, signIn, scanInbox, status } = useGoogle();
  return (
    <Screen contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
      <View style={{ gap: Spacing.three, alignItems: 'center', paddingVertical: Spacing.six }}>
        <ThemedText style={{ fontSize: 56, lineHeight: 64 }}>🧳</ThemedText>
        <ThemedText type="subtitle" style={{ textAlign: 'center' }}>
          No trips yet
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={{ textAlign: 'center' }}>
          Connect Gmail and Phantom will find your flight, hotel, car and restaurant confirmations and build a
          day-by-day timeline — synced to Google Calendar.
        </ThemedText>
      </View>
      <StatusBanner />
      <View style={{ gap: Spacing.two }}>
        {account ? (
          <Button title="Scan inbox again" onPress={() => scanInbox({ full: true })} loading={!!status} />
        ) : (
          <Button title="Connect Google account" onPress={signIn} loading={!!status} />
        )}
        <Button title="Try a demo trip" variant="secondary" onPress={() => dispatch({ type: 'loadDemo' })} />
        <Button title="Settings" variant="secondary" onPress={() => router.navigate('/settings')} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  chip: { borderRadius: 999, paddingHorizontal: Spacing.three, paddingVertical: Spacing.two },
  titleInput: { fontSize: 32, fontWeight: '600', borderBottomWidth: 1, paddingVertical: 4 },
  counts: { flexDirection: 'row', gap: Spacing.three, marginTop: Spacing.one },
});
