import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import React from 'react';
import { ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { t } from '@/i18n';
import { tapFeedback } from '@/speech';
import { useStore } from '@/store';
import { colors } from '@/theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

export default function TabsLayout() {
  const { lang, activeList } = useStore();
  const insets = useSafeAreaInsets();
  const toBuy = activeList.entries.filter((e) => !e.done).length;

  const icon = (on: IconName, off: IconName) =>
    function TabIcon({ color, focused }: { color: ColorValue; focused: boolean }) {
      return <Ionicons name={focused ? on : off} size={27} color={color as string} />;
    };

  return (
    <Tabs
      screenListeners={{ tabPress: () => tapFeedback() }}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.subtle,
        tabBarLabelStyle: { fontSize: 11.5, fontWeight: '700' },
        tabBarStyle: {
          height: 66 + insets.bottom,
          paddingTop: 6,
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: t('tabShop', lang), tabBarIcon: icon('storefront', 'storefront-outline') }} />
      <Tabs.Screen
        name="list"
        options={{
          title: t('tabList', lang),
          tabBarIcon: icon('clipboard', 'clipboard-outline'),
          tabBarBadge: toBuy > 0 ? toBuy : undefined,
          tabBarBadgeStyle: { backgroundColor: colors.accent, color: colors.text, fontWeight: '800' },
        }}
      />
      <Tabs.Screen name="lists" options={{ title: t('tabLists', lang), tabBarIcon: icon('albums', 'albums-outline') }} />
      <Tabs.Screen name="settings" options={{ title: t('tabSettings', lang), tabBarIcon: icon('settings', 'settings-outline') }} />
    </Tabs>
  );
}
