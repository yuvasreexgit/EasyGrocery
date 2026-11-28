import { useLocalSearchParams } from 'expo-router';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Header } from '@/components/Header';
import { ItemGrid } from '@/components/ItemTile';
import { Txt } from '@/components/Txt';
import { CATEGORY_BY_ID, CategoryId } from '@/data/catalog';
import { useItemActions } from '@/hooks';
import { t } from '@/i18n';
import { useStore } from '@/store';
import { colors } from '@/theme';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: CategoryId }>();
  const { lang, settings, allItems } = useStore();
  const { open, quickAdd } = useItemActions();
  const cat = CATEGORY_BY_ID[id];
  const items = useMemo(() => allItems.filter((i) => i.category === id), [allItems, id]);

  if (!cat) return null;

  return (
    <View style={styles.screen}>
      <Header
        back
        emoji={cat.emoji}
        title={lang === 'ta' ? cat.ta : cat.en}
        subtitle={`${settings.showOther ? (lang === 'ta' ? cat.en : cat.ta) + ' · ' : ''}${items.length} ${t('items', lang)}`}
        colors={[cat.color, cat.color, shade(cat.color)]}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <Txt size={13} color={colors.subtle} center style={{ marginBottom: 12 }}>
          {lang === 'ta' ? 'படத்தைத் தொட்டு அளவு தேர்வு செய்யுங்கள் · ＋ உடனே சேர்க்கும்' : 'Tap a picture to choose size · ＋ adds right away'}
        </Txt>
        <ItemGrid items={items} onOpen={open} onQuickAdd={quickAdd} />
      </ScrollView>
    </View>
  );
}

/** Slightly lighter version of a hex color, for the gradient end. */
function shade(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c: number) => Math.min(255, Math.round(c + (255 - c) * 0.25));
  const r = mix((n >> 16) & 255);
  const g = mix((n >> 8) & 255);
  const b = mix(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, paddingBottom: 140 },
});
