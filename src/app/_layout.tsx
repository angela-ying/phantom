import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import { GoogleProvider } from '@/state/google';
import { SharedProvider } from '@/state/shared';
import { StoreProvider } from '@/state/store';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <SharedProvider>
        <StoreProvider>
          <GoogleProvider>
            <AnimatedSplashOverlay />
            <AppTabs />
          </GoogleProvider>
        </StoreProvider>
      </SharedProvider>
    </ThemeProvider>
  );
}
