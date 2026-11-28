import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Linking, Pressable, StyleSheet, View } from 'react-native';
import { ItemPhoto } from '@/components/ItemPhoto';
import { Txt } from '@/components/Txt';
import credits from '@/data/photoCredits.json';
import { itemName, t } from '@/i18n';
import { useStore } from '@/store';
import { colors, radius } from '@/theme';

type Credit = { file: string; title: string; author: string; license: string; source: string };

/** Attribution for every built-in photo (required by CC BY / CC BY-SA licences). */
export default function CreditsScreen() {
  const router = useRouter();
  const { lang, getItem } = useStore();
  const rows = Object.entries(credits as Record<string, Credit>)
    .map(([id, c]) => ({ id, c, item: getItem(id) }))
    .filter((r) => r.item);

  return (
    <View style={styles.screen}>
      <View style={styles.top}>
        <Txt size={22} weight="900" style={{ flex: 1 }}>
          📷 {t('photoCredits', lang)}
        </Txt>
        <Pressable onPress={() => router.back()} style={styles.close} accessibilityLabel={t('close', lang)}>
          <Ionicons name="close" size={26} color={colors.text} />
        </Pressable>
      </View>
      <FlatList
        data={rows}
        keyExtractor={(r) => r.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <Txt size={14} color={colors.subtle} style={{ marginBottom: 12 }}>
            {t('photoCreditsHint', lang)}
          </Txt>
        }
        renderItem={({ item: r }) => (
          <Pressable style={styles.row} onPress={() => Linking.openURL(r.c.source)} accessibilityRole="link">
            {r.item && <ItemPhoto item={r.item} size={52} radius={10} />}
            <View style={{ flex: 1 }}>
              <Txt size={15} weight="800">
                {r.item ? itemName(r.item, lang) : r.id}
              </Txt>
              <Txt size={12} color={colors.subtle} numberOfLines={2}>
                {r.c.author} · {r.c.license}
              </Txt>
              <Txt size={11} color={colors.faint} numberOfLines={1}>
                {r.c.title}
              </Txt>
            </View>
            <Ionicons name="open-outline" size={18} color={colors.faint} />
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  top: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  close: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 16, paddingBottom: 40, gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10, borderRadius: radius.md, backgroundColor: colors.card },
});
