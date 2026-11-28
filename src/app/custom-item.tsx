import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useToast } from '@/components/Toast';
import { Txt } from '@/components/Txt';
import { CATEGORIES, CATEGORY_DEFAULT_SIZES, CategoryId } from '@/data/catalog';
import { t } from '@/i18n';
import { successFeedback } from '@/speech';
import { useStore } from '@/store';
import { colors, radius, TOUCH } from '@/theme';

const EMOJIS = [
  '🛍️', '📦', '🥫', '🫙', '🧂', '🌶️', '🫘', '🌾', '🍚', '🥜', '🍪', '🍫', '🍬', '🥛', '🧈', '🍞',
  '🧴', '🧼', '🧽', '🧻', '🪥', '🪔', '🕯️', '🧹', '🧺', '💊', '🩹', '👶', '🐶', '🔋', '💡', '✏️',
];

/** Add an item that isn't in the catalog, named in any language. */
export default function CustomItemScreen() {
  const params = useLocalSearchParams<{ name?: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const { lang, settings, createCustom, checkpoint, dispatch } = useStore();
  const [name, setName] = useState(params.name ?? '');
  const [emoji, setEmoji] = useState(EMOJIS[0]);
  const [category, setCategory] = useState<CategoryId>('snacks');

  const save = () => {
    const clean = name.trim();
    if (!clean) return;
    const item = createCustom({ name: clean, emoji, category, sizes: CATEGORY_DEFAULT_SIZES[category] });
    checkpoint();
    dispatch({ type: 'add', input: { itemId: item.id, size: item.defaultSize, count: 1 } });
    successFeedback();
    toast({ emoji, message: `${clean} ${t('added', lang)}`, undoable: true });
    router.back();
  };

  return (
    <View style={styles.screen}>
      <View style={styles.top}>
        <Txt size={22} weight="900" style={{ flex: 1 }}>
          {emoji} {t('addOwn', lang)}
        </Txt>
        <Pressable onPress={() => router.back()} style={styles.close} accessibilityLabel={t('close', lang)}>
          <Ionicons name="close" size={26} color={colors.text} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Txt size={14} weight="800" color={colors.subtle}>
          {t('itemName', lang)}
        </Txt>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder={lang === 'ta' ? 'எ.கா. நூல், பேட்டரி' : 'e.g. thread, battery'}
          placeholderTextColor={colors.faint}
          style={[styles.input, { fontSize: 18 * settings.textScale }]}
          autoFocus
          maxLength={40}
        />

        <Txt size={14} weight="800" color={colors.subtle} style={styles.label}>
          {t('picture', lang)}
        </Txt>
        <View style={styles.wrap}>
          {EMOJIS.map((e) => (
            <Pressable key={e} onPress={() => setEmoji(e)} style={[styles.emojiBtn, e === emoji && styles.emojiOn]}>
              <Txt size={26}>{e}</Txt>
            </Pressable>
          ))}
        </View>

        <Txt size={14} weight="800" color={colors.subtle} style={styles.label}>
          {t('category', lang)}
        </Txt>
        <View style={styles.wrap}>
          {CATEGORIES.map((c) => (
            <Pressable
              key={c.id}
              onPress={() => setCategory(c.id)}
              style={[styles.cat, { borderColor: c.color }, category === c.id && { backgroundColor: c.color }]}
            >
              <Txt size={14} weight="800" color={category === c.id ? '#fff' : c.color}>
                {c.emoji} {lang === 'ta' ? c.ta : c.en}
              </Txt>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        <Pressable
          onPress={save}
          disabled={!name.trim()}
          style={[styles.saveBtn, !name.trim() && { opacity: 0.4 }]}
          accessibilityRole="button"
        >
          <Ionicons name="add-circle" size={26} color="#fff" />
          <Txt size={18} weight="900" color="#fff">
            {t('save', lang)} + {t('addToList', lang)}
          </Txt>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  top: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  close: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 20, paddingBottom: 30 },
  label: { marginTop: 22, marginBottom: 2 },
  input: {
    marginTop: 8,
    minHeight: TOUCH,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    color: colors.text,
  },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  emojiBtn: { width: 50, height: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.card, borderWidth: 2, borderColor: 'transparent' },
  emojiOn: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  cat: { minHeight: 42, paddingHorizontal: 12, borderRadius: 21, borderWidth: 2, justifyContent: 'center', backgroundColor: colors.card },
  footer: { paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.border },
  saveBtn: {
    minHeight: TOUCH + 4,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
});
