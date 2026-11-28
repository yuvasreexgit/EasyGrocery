import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { ChoiceSheet } from '@/components/ChoiceSheet';
import { Header, HeaderPill } from '@/components/Header';
import { useToast } from '@/components/Toast';
import { Txt } from '@/components/Txt';
import { t } from '@/i18n';
import { successFeedback, tapFeedback, useSpeak } from '@/speech';
import { GroceryList, useStore } from '@/store';
import { colors, radius, shadow } from '@/theme';

export default function ListsScreen() {
  const router = useRouter();
  const { lang, lists, activeListId, dispatch } = useStore();
  const speak = useSpeak();
  const toast = useToast();
  const [toDelete, setToDelete] = useState<GroceryList | null>(null);

  const use = (l: GroceryList) => {
    successFeedback();
    dispatch({ type: 'setActive', id: l.id });
    speak(l.name, lang);
    router.navigate('/list');
  };

  return (
    <View style={styles.screen}>
      <Header
        title={t('tabLists', lang)}
        subtitle={`${lists.length} ${lang === 'ta' ? 'பட்டியல்கள்' : 'lists'}`}
        right={<HeaderPill icon="add" label={t('newList', lang)} onPress={() => router.push('/new-list')} />}
      />
      <ScrollView contentContainerStyle={styles.content}>
        {lists.map((l) => {
          const total = l.entries.length;
          const bought = l.entries.filter((e) => e.done).length;
          const active = l.id === activeListId;
          return (
            <View key={l.id} style={[styles.card, active && { borderColor: l.color }]}>
              <Pressable accessibilityRole="button" onPress={() => use(l)} style={({ pressed }) => [styles.cardTop, pressed && { opacity: 0.7 }]}>
                <View style={[styles.emoji, { backgroundColor: l.color }]}>
                  <Txt size={28}>{l.emoji}</Txt>
                </View>
                <View style={{ flex: 1 }}>
                  <Txt size={18} weight="900" numberOfLines={2}>
                    {l.name}
                  </Txt>
                  <Txt size={13} color={colors.subtle}>
                    {total} {t('items', lang)} · {bought} {t('bought', lang)} · {new Date(l.createdAt).toLocaleDateString()}
                  </Txt>
                </View>
                {active && (
                  <View style={[styles.activeBadge, { backgroundColor: l.color }]}>
                    <Ionicons name="checkmark-circle" size={14} color="#fff" />
                    <Txt size={11.5} weight="800" color="#fff">
                      {t('active', lang)}
                    </Txt>
                  </View>
                )}
              </Pressable>

              <View style={styles.track}>
                <View style={[styles.fill, { width: `${total ? Math.round((bought / total) * 100) : 0}%`, backgroundColor: l.color }]} />
              </View>

              <View style={styles.buttons}>
                <SmallBtn icon="open-outline" label={t('use', lang)} onPress={() => use(l)} />
                <SmallBtn
                  icon="copy-outline"
                  label={t('copy', lang)}
                  onPress={() => {
                    tapFeedback();
                    dispatch({ type: 'duplicateList', id: l.id, name: `${l.name} (${t('copyOf', lang)})` });
                    toast({ emoji: '📋', message: `${l.name} → ${t('copy', lang)}` });
                  }}
                />
                <SmallBtn icon="trash-outline" label={t('delete', lang)} danger onPress={() => setToDelete(l)} />
              </View>
            </View>
          );
        })}

        <Pressable style={styles.newBtn} onPress={() => router.push('/new-list')} accessibilityRole="button">
          <Ionicons name="add-circle" size={26} color={colors.primary} />
          <Txt size={17} weight="900" color={colors.primary}>
            {t('newList', lang)}
          </Txt>
        </Pressable>
      </ScrollView>

      <ChoiceSheet
        visible={!!toDelete}
        title={`${t('deleteConfirm', lang)}\n${toDelete?.emoji ?? ''} ${toDelete?.name ?? ''}`}
        cancelLabel={t('cancel', lang)}
        onClose={() => setToDelete(null)}
        choices={[
          {
            emoji: '🗑️',
            label: t('delete', lang),
            danger: true,
            onPress: () => toDelete && dispatch({ type: 'deleteList', id: toDelete.id }),
          },
        ]}
      />
    </View>
  );
}

function SmallBtn(props: { icon: React.ComponentProps<typeof Ionicons>['name']; label: string; onPress: () => void; danger?: boolean }) {
  const color = props.danger ? colors.danger : colors.text;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={props.onPress}
      style={({ pressed }) => [styles.smallBtn, props.danger && { backgroundColor: colors.dangerSoft }, pressed && { opacity: 0.7 }]}
    >
      <Ionicons name={props.icon} size={20} color={color} />
      <Txt size={12} weight="800" color={color} numberOfLines={1}>
        {props.label}
      </Txt>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, paddingBottom: 140, gap: 12 },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, padding: 14, gap: 12, borderWidth: 2, borderColor: 'transparent', ...shadow },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  emoji: { width: 56, height: 56, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  activeBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  track: { height: 8, borderRadius: 4, backgroundColor: colors.border, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 4 },
  buttons: { flexDirection: 'row', gap: 8 },
  smallBtn: {
    flex: 1,
    minHeight: 56,
    borderRadius: radius.sm,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingHorizontal: 4,
  },
  newBtn: {
    minHeight: 60,
    borderRadius: radius.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
});
