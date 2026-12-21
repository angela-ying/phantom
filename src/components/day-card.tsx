import { useState } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { KindStyle, Spacing } from '@/constants/theme';
import { Alert } from '@/lib/alert';
import { datePart, daysBetween, formatDay, formatTime } from '@/lib/dates';
import type { Place, Reservation, TimelineDay, TimelineEntry } from '@/lib/types';
import { useTheme } from '@/hooks/use-theme';

interface Props {
  day: TimelineDay;
  dayNumber: number;
  isToday: boolean;
  isLastDay: boolean;
  reservations: Record<string, Reservation>;
  onRemove: (id: string) => void;
}

export function DayCard({ day, dayNumber, isToday, isLastDay, reservations, onRemove }: Props) {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.backgroundElement, borderColor: isToday ? theme.accent : 'transparent' },
      ]}>
      <View style={styles.dayHeader}>
        <ThemedText type="smallBold" themeColor="textSecondary" style={styles.caps}>
          Day {dayNumber} · {formatDay(day.date)}
        </ThemedText>
        {isToday ? (
          <View style={[styles.todayPill, { backgroundColor: theme.accent }]}>
            <ThemedText type="smallBold" style={{ color: '#fff', fontSize: 12, lineHeight: 16 }}>
              TODAY
            </ThemedText>
          </View>
        ) : null}
      </View>

      <TonightBanner day={day} isLastDay={isLastDay} />

      {day.entries.length ? (
        <View style={styles.entries}>
          {day.entries.map((e, i) => (
            <EntryRow
              key={e.key}
              entry={e}
              isLast={i === day.entries.length - 1}
              reservation={reservations[e.reservationId]}
              onRemove={onRemove}
            />
          ))}
        </View>
      ) : (
        <ThemedText type="small" themeColor="textSecondary" style={{ paddingHorizontal: Spacing.one }}>
          Nothing scheduled — a free day.
        </ThemedText>
      )}
    </View>
  );
}

function TonightBanner({ day, isLastDay }: { day: TimelineDay; isLastDay: boolean }) {
  const theme = useTheme();

  if (day.stay) {
    const s = day.stay;
    const nights = Math.max(1, daysBetween(datePart(s.start.local), datePart(s.end.local)));
    const night = daysBetween(datePart(s.start.local), day.date) + 1;
    const address = s.place.address ?? s.place.city;
    return (
      <Pressable
        onPress={() => openMaps(s.place)}
        style={[styles.tonight, { backgroundColor: `${KindStyle.lodging.color}1A` }]}>
        <ThemedText type="smallBold" style={[styles.caps, { color: KindStyle.lodging.color }]}>
          🛏️ Tonight
        </ThemedText>
        <ThemedText style={styles.tonightTitle}>{s.title}</ThemedText>
        {address ? (
          <ThemedText type="small" themeColor="textSecondary" numberOfLines={2}>
            {address}
          </ThemedText>
        ) : null}
        <ThemedText type="small" themeColor="textSecondary">
          Night {night} of {nights}
          {s.confirmation ? ` · Conf. ${s.confirmation}` : ''}
        </ThemedText>
      </Pressable>
    );
  }

  if (day.overnightTransit) {
    const t = day.overnightTransit;
    const style = KindStyle[t.kind];
    return (
      <View style={[styles.tonight, { backgroundColor: `${style.color}1A` }]}>
        <ThemedText type="smallBold" style={[styles.caps, { color: style.color }]}>
          {style.icon} Overnight {t.kind === 'flight' ? 'flight' : 'journey'}
        </ThemedText>
        <ThemedText style={styles.tonightTitle}>{t.title}</ThemedText>
      </View>
    );
  }

  if (day.missingStay) {
    return (
      <View style={[styles.tonight, { backgroundColor: theme.warningSoft }]}>
        <ThemedText type="smallBold" style={[styles.caps, { color: theme.warning }]}>
          ⚠️ No lodging booked tonight
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          If you have a booking, scan your inbox again or check that its confirmation arrived.
        </ThemedText>
      </View>
    );
  }

  if (isLastDay) {
    return (
      <View style={[styles.tonight, { backgroundColor: theme.background }]}>
        <ThemedText type="smallBold" themeColor="textSecondary" style={styles.caps}>
          🏠 Heading home
        </ThemedText>
      </View>
    );
  }
  return null;
}

function EntryRow({
  entry,
  reservation,
  isLast,
  onRemove,
}: {
  entry: TimelineEntry;
  reservation?: Reservation;
  isLast: boolean;
  onRemove: (id: string) => void;
}) {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const style = KindStyle[entry.kind];

  return (
    <Pressable onPress={() => setOpen((o) => !o)} style={styles.row} accessibilityRole="button">
      <View style={styles.timeCol}>
        <ThemedText type="smallBold">{entry.time ? formatTime(entry.time) : ''}</ThemedText>
      </View>
      <View style={styles.rail}>
        <View style={[styles.dot, { backgroundColor: `${style.color}22`, borderColor: style.color }]}>
          <ThemedText style={{ fontSize: 13, lineHeight: 18 }}>{style.icon}</ThemedText>
        </View>
        {!isLast ? <View style={[styles.line, { backgroundColor: theme.border }]} /> : null}
      </View>
      <View style={styles.body}>
        <ThemedText type="smallBold" style={[styles.caps, { color: style.color }]}>
          {entry.label}
          {reservation?.confidence === 'heuristic' ? '  · needs review' : ''}
        </ThemedText>
        <ThemedText style={{ fontWeight: '600' }}>{entry.title}</ThemedText>
        {entry.subtitle ? (
          <ThemedText type="small" themeColor="textSecondary">
            {entry.subtitle}
          </ThemedText>
        ) : null}
        {open && reservation ? <Details r={reservation} onRemove={onRemove} /> : null}
      </View>
    </Pressable>
  );
}

function placeOf(r: Reservation): Place | undefined {
  switch (r.kind) {
    case 'flight':
    case 'train':
      return r.departure;
    case 'car':
      return r.pickup;
    case 'sights':
      return r.sights.find((s) => s.place)?.place;
    default:
      return r.place;
  }
}

function openMaps(p?: Place) {
  const q = p?.address || [p?.name, p?.city].filter(Boolean).join(', ') || p?.code;
  if (!q) return;
  Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`);
}

function Details({ r, onRemove }: { r: Reservation; onRemove: (id: string) => void }) {
  const theme = useTheme();
  const rows: [string, string | undefined][] = [
    ['Confirmation', r.confirmation],
    ['Provider', r.provider],
    ['Seat', r.kind === 'flight' ? r.seat : undefined],
    ['Notes', r.notes],
    ['From email', r.source?.subject],
  ];
  const place = placeOf(r);
  return (
    <View style={[styles.details, { borderColor: theme.border }]}>
      {r.confidence === 'heuristic' ? (
        <ThemedText type="small" style={{ color: theme.warning }}>
          Detected from email text without structured data — double-check the details.
        </ThemedText>
      ) : null}
      {rows
        .filter(([, v]) => v)
        .map(([k, v]) => (
          <View key={k} style={styles.detailRow}>
            <ThemedText type="small" themeColor="textSecondary" style={{ width: 96 }}>
              {k}
            </ThemedText>
            <ThemedText type="small" style={{ flex: 1 }} selectable>
              {v}
            </ThemedText>
          </View>
        ))}
      <View style={styles.actions}>
        {place && (place.address || place.name || place.code) ? (
          <ThemedText type="linkPrimary" onPress={() => openMaps(place)}>
            Open in Maps
          </ThemedText>
        ) : null}
        <ThemedText
          type="link"
          style={{ color: '#DC2626' }}
          onPress={() =>
            Alert.alert('Remove reservation?', `"${r.title}" will be removed from this trip and your calendar.`, [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Remove', style: 'destructive', onPress: () => onRemove(r.id) },
            ])
          }>
          Remove
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 20, padding: Spacing.three, gap: Spacing.three, borderWidth: 2 },
  dayHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  caps: { textTransform: 'uppercase', letterSpacing: 0.6, fontSize: 12, lineHeight: 16 },
  todayPill: { borderRadius: 999, paddingHorizontal: Spacing.two, paddingVertical: 2 },
  tonight: { borderRadius: 14, padding: Spacing.three, gap: 2 },
  tonightTitle: { fontSize: 20, lineHeight: 26, fontWeight: '700' },
  entries: {},
  row: { flexDirection: 'row', minHeight: 56 },
  timeCol: { width: 72, paddingTop: 6 },
  rail: { width: 36, alignItems: 'center' },
  dot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: { flex: 1, width: 2, marginVertical: 2 },
  body: { flex: 1, paddingLeft: Spacing.two, paddingBottom: Spacing.three, gap: 1 },
  details: { marginTop: Spacing.two, paddingTop: Spacing.two, borderTopWidth: StyleSheet.hairlineWidth, gap: 4 },
  detailRow: { flexDirection: 'row', gap: Spacing.two },
  actions: { flexDirection: 'row', gap: Spacing.four, marginTop: 4 },
});
