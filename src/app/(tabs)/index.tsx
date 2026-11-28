import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { Header, HeaderPill } from '@/components/Header';
import { ItemPhoto } from '@/components/ItemPhoto';
import { ItemGrid } from '@/components/ItemTile';
import { Txt } from '@/components/Txt';
import { CATEGORIES, POPULAR, TEMPLATES } from '@/data/catalog';
import { useItemActions } from '@/hooks';
import { itemName, otherLang, t } from '@/i18n';
import { useSpeak } from '@/speech';
import { searchItems, useStore } from '@/store';
import { colors, radius, shadow } from '@/theme';

export default function ShopScreen() {
  const router = useRouter();
  const { lang, settings, activeList, allItems, stats, getItem, dispatch } = useStore();
  const { open, quickAdd, addTemplate } = useItemActions();
  const speak = useSpeak();
  const [query, setQuery] = useState('');

  const results = useMemo(() => searchItems(allItems, query), [allItems, query]);

  const often = useMemo(() => {
    const ranked = Object.entries(stats)
      .sort((a, b) => b[1] - a[1])
      .map(([id]) => getItem(id))
      .filter((i): i is NonNullable<typeof i> => !!i)
      .slice(0, 12);
    return ranked.length >= 4 ? ranked : POPULAR.map((id) => getItem(id)).filter((i): i is NonNullable<typeof i> => !!i);
  }, [stats, getItem]);
  const hasHistory = Object.keys(stats).length >= 4;

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const i of allItems) map[i.category] = (map[i.category] ?? 0) + 1;
    return map;
  }, [allItems]);

  const toBuy = activeList.entries.filter((e) => !e.done).length;

  return (
    <View style={styles.screen}>
      <Header
        title={t('greeting', lang)}
        subtitle={t('tagline', lang)}
        right={
          <HeaderPill
            label={lang === 'ta' ? 'A  English' : 'அ  தமிழ்'}
            onPress={() => {
              const next = otherLang(lang);
              dispatch({ type: 'settings', patch: { lang: next } });
              speak(next === 'ta' ? 'தமிழ்' : 'English', next);
            }}
          />
        }
      >
        <Pressable accessibilityRole="button" onPress={() => router.navigate('/lists')} style={styles.listChip}>
          <Txt size={20}>{activeList.emoji}</Txt>
          <View style={{ flex: 1 }}>
            <Txt size={11.5} color="rgba(255,255,255,0.8)">
              {t('addingTo', lang)}
            </Txt>
            <Txt size={15} weight="800" color="#fff" numberOfLines={1}>
              {activeList.name} · {toBuy} {t('items', lang)}
            </Txt>
          </View>
          <Ionicons name="swap-horizontal" size={20} color="#fff" />
        </Pressable>

        <View style={styles.search}>
          <Ionicons name="search" size={20} color={colors.subtle} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={t('search', lang)}
            placeholderTextColor={colors.faint}
            style={[styles.searchInput, { fontSize: 16 * settings.textScale }]}
            autoCorrect={false}
            returnKeyType="search"
          />
          {query ? (
            <Pressable onPress={() => setQuery('')} hitSlop={10} accessibilityLabel="Clear search">
              <Ionicons name="close-circle" size={22} color={colors.faint} />
            </Pressable>
          ) : null}
        </View>
      </Header>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {query ? (
          results.length ? (
            <ItemGrid items={results} onOpen={open} onQuickAdd={quickAdd} />
          ) : (
            <View style={styles.empty}>
              <Txt size={48}>🔎</Txt>
              <Txt size={16} color={colors.subtle} center>
                {t('noResults', lang)}
              </Txt>
              <Pressable
                style={styles.primaryBtn}
                onPress={() => router.push({ pathname: '/custom-item', params: { name: query } })}
                accessibilityRole="button"
              >
                <Ionicons name="add-circle" size={22} color="#fff" />
                <Txt size={16} weight="800" color="#fff">
                  {t('addOwn', lang)}
                </Txt>
              </Pressable>
            </View>
          )
        ) : (
          <>
            {/* Ready-made lists */}
            <SectionTitle title={t('quickLists', lang)} hint={t('quickListsHint', lang)} />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hRow}>
              {TEMPLATES.map((tpl) => (
                <Pressable
                  key={tpl.id}
                  accessibilityRole="button"
                  onPress={() => addTemplate(tpl.id)}
                  style={({ pressed }) => [styles.template, { backgroundColor: tpl.color }, pressed && { transform: [{ scale: 0.97 }] }]}
                >
                  <Txt size={32}>{tpl.emoji}</Txt>
                  <Txt size={15} weight="800" color="#fff" numberOfLines={2}>
                    {lang === 'ta' ? tpl.ta : tpl.en}
                  </Txt>
                  <View style={styles.templateFoot}>
                    <Txt size={12} weight="700" color="rgba(255,255,255,0.9)">
                      {tpl.items.length} {t('items', lang)}
                    </Txt>
                    <Ionicons name="add-circle" size={24} color="#fff" />
                  </View>
                </Pressable>
              ))}
            </ScrollView>

            {/* Often bought / popular */}
            <SectionTitle title={hasHistory ? t('often', lang) : t('popular', lang)} />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hRow}>
              {often.map((item) => (
                <View key={item.id} style={styles.mini}>
                  <Pressable onPress={() => open(item)} style={styles.miniMain} accessibilityRole="button">
                    <ItemPhoto item={item} size={60} radius={14} />
                    <Txt size={12.5} weight="700" center numberOfLines={2}>
                      {itemName(item, lang)}
                    </Txt>
                  </Pressable>
                  <Pressable onPress={() => quickAdd(item)} hitSlop={6} style={styles.miniPlus} accessibilityLabel="Quick add">
                    <Ionicons name="add" size={18} color="#fff" />
                  </Pressable>
                </View>
              ))}
            </ScrollView>

            {/* Categories */}
            <SectionTitle title={t('categories', lang)} />
            <View style={styles.catGrid}>
              {CATEGORIES.map((c) => (
                <Pressable
                  key={c.id}
                  accessibilityRole="button"
                  accessibilityLabel={lang === 'ta' ? c.ta : c.en}
                  onPress={() => {
                    speak(lang === 'ta' ? c.ta : c.en, lang);
                    router.push({ pathname: '/category/[id]', params: { id: c.id } });
                  }}
                  style={({ pressed }) => [styles.cat, { backgroundColor: c.tint }, pressed && { transform: [{ scale: 0.97 }] }]}
                >
                  <View style={styles.catEmoji}>
                    <Txt size={30}>{c.emoji}</Txt>
                  </View>
                  <Txt size={15} weight="800" color={c.color} numberOfLines={2}>
                    {lang === 'ta' ? c.ta : c.en}
                  </Txt>
                  {settings.showOther && (
                    <Txt size={11} color={colors.subtle} numberOfLines={1}>
                      {lang === 'ta' ? c.en : c.ta}
                    </Txt>
                  )}
                  <Txt size={11.5} weight="700" color={colors.subtle}>
                    {counts[c.id] ?? 0} {t('items', lang)}
                  </Txt>
                </Pressable>
              ))}
            </View>

            <Pressable style={styles.ownBtn} onPress={() => router.push('/custom-item')} accessibilityRole="button">
              <Ionicons name="create-outline" size={22} color={colors.primary} />
              <Txt size={16} weight="800" color={colors.primary}>
                {t('addOwn', lang)}
              </Txt>
            </Pressable>
          </>
        )}
      </ScrollView>
    </View>
  );
}

function SectionTitle({ title, hint }: { title: string; hint?: string }) {
  return (
    <View style={styles.sectionTitle}>
      <Txt size={19} weight="900">
        {title}
      </Txt>
      {hint ? (
        <Txt size={12.5} color={colors.subtle}>
          {hint}
        </Txt>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  listChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.md,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 52,
    paddingHorizontal: 14,
    borderRadius: radius.md,
    backgroundColor: '#fff',
  },
  searchInput: { flex: 1, height: '100%', color: colors.text },
  content: { padding: 16, paddingBottom: 140 },
  sectionTitle: { marginTop: 10, marginBottom: 10 },
  hRow: { gap: 10, paddingRight: 16 },
  template: { width: 148, minHeight: 138, borderRadius: radius.lg, padding: 14, gap: 4, justifyContent: 'space-between', ...shadow },
  templateFoot: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  mini: { width: 100, minHeight: 130, borderRadius: radius.md, backgroundColor: colors.card, ...shadow },
  miniMain: { flex: 1, alignItems: 'center', gap: 4, paddingTop: 10, paddingHorizontal: 6, paddingBottom: 28 },
  miniPlus: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  cat: { width: '48.5%', minHeight: 140, borderRadius: radius.lg, padding: 14, gap: 3 },
  catEmoji: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.75)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  ownBtn: {
    marginTop: 18,
    minHeight: 56,
    borderRadius: radius.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  empty: { alignItems: 'center', gap: 12, paddingTop: 30 },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 54,
    paddingHorizontal: 22,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
  },
});
