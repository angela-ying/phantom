import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useGoogle } from '@/state/google';

/** Shows Gmail/Calendar progress or the last error, if any. */
export function StatusBanner() {
  const { status, error } = useGoogle();
  const theme = useTheme();
  if (!status && !error) return null;
  return (
    <View
      style={[
        styles.banner,
        { backgroundColor: error ? theme.warningSoft : theme.accentSoft },
      ]}>
      {status ? <ActivityIndicator size="small" color={theme.accent} /> : null}
      <ThemedText type="small" style={{ flex: 1, color: error ? theme.warning : theme.text }}>
        {status ?? error}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    padding: Spacing.three - 4,
    borderRadius: 12,
  },
});
