import { Alert, StyleSheet, Switch, View } from 'react-native';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { StatusBanner } from '@/components/status-banner';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { CALENDAR_NAME } from '@/lib/google/calendar';
import { useGoogle } from '@/state/google';
import { useStore } from '@/state/store';

function ago(ms?: number): string {
  if (!ms) return 'never';
  const mins = Math.round((Date.now() - ms) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} h ago`;
  return new Date(ms).toLocaleDateString();
}

export default function SettingsScreen() {
  const theme = useTheme();
  const { state, dispatch, reservationList } = useStore();
  const { account, status, signIn, signOut, scanInbox, syncNow } = useGoogle();
  const busy = !!status;

  return (
    <Screen>
      <ThemedText type="subtitle">Settings</ThemedText>
      <StatusBanner />

      <Card title="Google account">
        {account ? (
          <>
            <ThemedText>{account.name ?? account.email}</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {account.email}
            </ThemedText>
            <Button title="Disconnect" variant="secondary" onPress={signOut} disabled={busy} />
          </>
        ) : (
          <>
            <ThemedText type="small" themeColor="textSecondary">
              Phantom reads confirmation emails (read-only) and writes only to its own “{CALENDAR_NAME}” calendar. Your
              data stays on this device.
            </ThemedText>
            <Button title="Connect Google account" onPress={signIn} loading={busy} />
          </>
        )}
      </Card>

      <Card title="Gmail import">
        <Row label="Last scan" value={ago(state.gmail.lastScanAt)} />
        <Row label="Emails checked" value={String(state.gmail.scannedIds.length)} />
        <Row label="Reservations" value={String(reservationList.length)} />
        <Button title="Scan for new confirmations" onPress={() => scanInbox()} disabled={!account || busy} />
        <Button
          title="Rescan the last year"
          variant="secondary"
          onPress={() => scanInbox({ full: true })}
          disabled={!account || busy}
        />
      </Card>

      <Card title="Google Calendar">
        <View style={styles.switchRow}>
          <View style={{ flex: 1 }}>
            <ThemedText>Sync automatically</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Keeps “{CALENDAR_NAME}” up to date as reservations change.
            </ThemedText>
          </View>
          <Switch
            value={state.calendar.autoSync}
            onValueChange={(value) => dispatch({ type: 'setAutoSync', value })}
            trackColor={{ true: theme.accent }}
          />
        </View>
        <Row label="Last sync" value={ago(state.calendar.lastSyncAt)} />
        <Row label="Events" value={String(state.calendar.eventIds.length)} />
        <Button title="Sync now" variant="secondary" onPress={syncNow} disabled={!account || busy} />
      </Card>

      <Card title="Data">
        <Button title="Add demo trip" variant="secondary" onPress={() => dispatch({ type: 'loadDemo' })} />
        <Button
          title="Clear all data"
          variant="destructive"
          onPress={() =>
            Alert.alert('Clear all data?', 'Removes every trip from this device. Calendar events already synced stay.', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Clear', style: 'destructive', onPress: () => dispatch({ type: 'reset' }) },
            ])
          }
        />
      </Card>
    </Screen>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  const theme = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
      <ThemedText type="smallBold" themeColor="textSecondary" style={styles.cardTitle}>
        {title.toUpperCase()}
      </ThemedText>
      {children}
    </View>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <ThemedText type="small" themeColor="textSecondary">
        {label}
      </ThemedText>
      <ThemedText type="small">{value}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 18, padding: Spacing.three, gap: Spacing.two },
  cardTitle: { letterSpacing: 0.6 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
});
