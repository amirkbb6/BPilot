import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from 'nativewind';
import { QueryClientProvider } from '@tanstack/react-query';
import { useEffect } from 'react';
import { queryClient } from '@/lib/queryClient';
import { hydrateOnboarding, useSettingsStore } from '@/lib/stores';
import { useColorTheme } from '@/hooks/useColorTheme';
import { mockApi } from '@/lib/mockApi';

export default function RootLayout() {
  const colorTheme = useColorTheme();
  const dev = useSettingsStore((state) => state.dev);

  useEffect(() => {
    hydrateOnboarding();
  }, []);

  useEffect(() => {
    mockApi.configure(dev);
  }, [dev]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider value={colorTheme}>
          <Stack
            screenOptions={{
              headerShown: false,
              animation: 'fade'
            }}
          >
            <Stack.Screen name="(tabs)" options={{ title: 'Puriva Studio' }} />
            <Stack.Screen name="onboarding" options={{ presentation: 'fullScreenModal' }} />
            <Stack.Screen name="product/[slug]" options={{ presentation: 'modal' }} />
            <Stack.Screen name="cart" options={{ presentation: 'transparentModal' }} />
            <Stack.Screen name="checkout" options={{ headerShown: false }} />
            <Stack.Screen name="search" options={{ presentation: 'formSheet' }} />
          </Stack>
        </ThemeProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
