import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ItemPhoto } from '@/components/ItemPhoto';
import { CATEGORIES } from '@/data/catalog';
import { formatQty, t } from '@/i18n';
import { useStore } from '@/store';
import { colors, radius } from '@/theme';

/** Full-screen list to hand to the shopkeeper: Tamil + English side by side, big text. */
export default function ShopView() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { lang, activeList, getItem } = useStore();

  const rows = activeList.entries
    .filter((e) => !e.done)
    .map((e) => ({ entry: e, item: getItem(e.itemId) }))
    .filter((r): r is { entry: typeof r.entry; item: NonNullable<typeof r.item> } => !!r.item)
    .sort(
      (a, b) =>
        CATEGORIES.findIndex((c) => c.id === a.item.category) - CATEGORIES.findIndex((c) => c.id === b.item.category),
    );

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <View style={styles.head}>
        <Text style={styles.title}>🛒 மளிகைப் பட்டியல்</Text>
        <Text style={styles.subtitle}>
          Grocery list · {rows.length} {t('items', 'en')}
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 24 }}>
        {rows.map(({ entry, item }, i) => (
          <View key={entry.key} style={styles.row}>
            <Text style={styles.num}>{i + 1}</Text>
            <ItemPhoto item={item} size={56} radius={12} />
            <View style={{ flex: 1 }}>
              <Text style={styles.ta}>{item.ta}</Text>
              {!item.custom && <Text style={styles.en}>{item.en}</Text>}
              {entry.brand || entry.note ? (
                <Text style={styles.extra}>{[entry.brand, entry.note].filter(Boolean).join(' · ')}</Text>
              ) : null}
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.qty}>{formatQty(entry.size, entry.count, 'ta')}</Text>
              <Text style={styles.en}>{formatQty(entry.size, entry.count, 'en')}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <Pressable
        onPress={() => router.back()}
        style={[styles.close, { marginBottom: insets.bottom + 12 }]}
        accessibilityRole="button"
      >
        <Ionicons name="close-circle" size={26} color="#fff" />
        <Text style={styles.closeText}>{t('close', lang)}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  head: { alignItems: 'center', paddingBottom: 12, borderBottomWidth: 2, borderBottomColor: colors.border, marginHorizontal: 18 },
  title: { fontSize: 28, fontWeight: '900', color: colors.text },
  subtitle: { fontSize: 16, color: colors.subtle, marginTop: 2 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.border },
  num: { fontSize: 18, fontWeight: '800', color: colors.faint, width: 26 },
  ta: { fontSize: 22, fontWeight: '900', color: colors.text },
  en: { fontSize: 15, color: colors.subtle },
  extra: { fontSize: 14, color: colors.accent, fontWeight: '700' },
  qty: { fontSize: 22, fontWeight: '900', color: colors.primary },
  close: {
    marginHorizontal: 18,
    minHeight: 60,
    borderRadius: radius.md,
    backgroundColor: colors.text,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  closeText: { color: '#fff', fontSize: 19, fontWeight: '900' },
});
