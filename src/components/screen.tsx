import { forwardRef, type ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, View, type ScrollViewInstance, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** Scrollable tab screen that clears the status bar and the native tab bar. */
export const Screen = forwardRef<ScrollViewInstance, ScrollViewProps & { children: ReactNode }>(function Screen(
  { children, contentContainerStyle, ...rest },
  ref,
) {
  const theme = useTheme();
  const safe = useSafeAreaInsets();
  const insets = { ...safe, bottom: safe.bottom + BottomTabInset + Spacing.three };
  const padding = Platform.select({
    ios: { paddingTop: Spacing.three },
    // The web build shows a floating tab bar at the top.
    web: { paddingTop: Spacing.six + Spacing.five, paddingBottom: Spacing.four },
    default: { paddingTop: insets.top + Spacing.three, paddingBottom: insets.bottom },
  });

  return (
    <ScrollView
      ref={ref}
      style={{ flex: 1, backgroundColor: theme.background }}
      contentInset={insets}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[styles.content, padding, contentContainerStyle]}
      {...rest}>
      <View style={styles.inner}>{children}</View>
    </ScrollView>
  );
});

const styles = StyleSheet.create({
  content: { paddingHorizontal: Spacing.three, alignItems: 'center' },
  inner: { width: '100%', maxWidth: MaxContentWidth, gap: Spacing.three },
});
