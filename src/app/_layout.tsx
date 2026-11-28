import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LanguageOverlay } from '@/components/LanguageOverlay';
import { ToastProvider } from '@/components/Toast';
import { StoreProvider, useStore } from '@/store';
import { colors } from '@/theme';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <ToastProvider>
          <StatusBar style="light" />
          <Root />
        </ToastProvider>
      </StoreProvider>
    </SafeAreaProvider>
  );
}

function Root() {
  const { loaded, settings } = useStore();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="category/[id]" />
        <Stack.Screen
          name="item/[id]"
          options={{ presentation: 'formSheet', sheetAllowedDetents: [0.85, 1], sheetGrabberVisible: true, sheetCornerRadius: 28 }}
        />
        <Stack.Screen name="shop-view" options={{ presentation: 'fullScreenModal' }} />
        <Stack.Screen name="new-list" options={{ presentation: 'modal' }} />
        <Stack.Screen name="custom-item" options={{ presentation: 'modal' }} />
        <Stack.Screen name="credits" options={{ presentation: 'modal' }} />
      </Stack>
      {loaded && !settings.lang && <LanguageOverlay />}
    </View>
  );
}
