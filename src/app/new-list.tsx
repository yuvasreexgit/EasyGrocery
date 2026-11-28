import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Txt } from '@/components/Txt';
import { TEMPLATES } from '@/data/catalog';
import { t } from '@/i18n';
import { successFeedback, tapFeedback } from '@/speech';
import { useStore } from '@/store';
import { colors, radius, TOUCH } from '@/theme';

const NAME_IDEAS = [
  { ta: 'மாத மளிகை', en: 'Monthly groceries', emoji: '🛒' },
  { ta: 'வார மளிகை', en: 'Weekly groceries', emoji: '🗓️' },
  { ta: 'பண்டிகை', en: 'Festival', emoji: '🎉' },
  { ta: 'பூஜை', en: 'Pooja', emoji: '🪔' },
  { ta: 'சுத்தம்', en: 'Cleaning', emoji: '🧽' },
  { ta: 'அம்மா வீடு', en: "Amma's house", emoji: '🏠' },
];
const EMOJIS = ['🛒', '🗓️', '🎉', '🪔', '🧽', '🧴', '🏠', '🍚', '🎁', '⭐', '❤️', '🌾'];
const COLORS = ['#0B6E4F', '#B45309', '#4338CA', '#C026D3', '#0E7490', '#DB2777', '#B91C1C', '#475569'];

export default function NewListScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { lang, settings, dispatch } = useStore();
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('🛒');
  const [color, setColor] = useState(COLORS[0]);
  const [templateId, setTemplateId] = useState<string | undefined>(undefined);

  const create = () => {
    const finalName = name.trim() || (lang === 'ta' ? NAME_IDEAS[0].ta : NAME_IDEAS[0].en);
    dispatch({ type: 'createList', name: finalName, emoji, color, templateId });
    successFeedback();
    router.back();
    router.navigate('/list');
  };

  return (
    <View style={styles.screen}>
      <View style={[styles.top, { paddingTop: 16 }]}>
        <Txt size={22} weight="900" style={{ flex: 1 }}>
          {emoji} {t('newList', lang)}
        </Txt>
        <Pressable onPress={() => router.back()} style={styles.close} accessibilityLabel={t('close', lang)}>
          <Ionicons name="close" size={26} color={colors.text} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Txt size={14} weight="800" color={colors.subtle}>
          {t('listName', lang)}
        </Txt>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder={lang === 'ta' ? NAME_IDEAS[0].ta : NAME_IDEAS[0].en}
          placeholderTextColor={colors.faint}
          style={[styles.input, { fontSize: 18 * settings.textScale }]}
          maxLength={40}
        />
        <View style={styles.wrap}>
          {NAME_IDEAS.map((idea) => (
            <Pressable
              key={idea.en}
              onPress={() => {
                tapFeedback();
                setName(lang === 'ta' ? idea.ta : idea.en);
                setEmoji(idea.emoji);
              }}
              style={styles.idea}
            >
              <Txt size={14} weight="700">
                {idea.emoji} {lang === 'ta' ? idea.ta : idea.en}
              </Txt>
            </Pressable>
          ))}
        </View>

        <Txt size={14} weight="800" color={colors.subtle} style={styles.label}>
          {t('picture', lang)}
        </Txt>
        <View style={styles.wrap}>
          {EMOJIS.map((e) => (
            <Pressable key={e} onPress={() => setEmoji(e)} style={[styles.emojiBtn, e === emoji && { borderColor: color, backgroundColor: '#fff' }]}>
              <Txt size={26}>{e}</Txt>
            </Pressable>
          ))}
        </View>

        <View style={[styles.wrap, { marginTop: 12 }]}>
          {COLORS.map((c) => (
            <Pressable key={c} onPress={() => setColor(c)} style={[styles.colorDot, { backgroundColor: c }]} accessibilityLabel={c}>
              {c === color && <Ionicons name="checkmark" size={22} color="#fff" />}
            </Pressable>
          ))}
        </View>

        <Txt size={14} weight="800" color={colors.subtle} style={styles.label}>
          {t('startWith', lang)}
        </Txt>
        <View style={{ gap: 8 }}>
          <TemplateOption emoji="📄" label={t('emptyStart', lang)} selected={!templateId} onPress={() => setTemplateId(undefined)} />
          {TEMPLATES.map((tpl) => (
            <TemplateOption
              key={tpl.id}
              emoji={tpl.emoji}
              label={`${lang === 'ta' ? tpl.ta : tpl.en} · ${tpl.items.length} ${t('items', lang)}`}
              selected={templateId === tpl.id}
              onPress={() => setTemplateId(tpl.id)}
            />
          ))}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        <Pressable onPress={create} style={[styles.createBtn, { backgroundColor: color }]} accessibilityRole="button">
          <Ionicons name="checkmark-circle" size={26} color="#fff" />
          <Txt size={18} weight="900" color="#fff">
            {t('create', lang)}
          </Txt>
        </Pressable>
      </View>
    </View>
  );
}

function TemplateOption(props: { emoji: string; label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: props.selected }}
      onPress={props.onPress}
      style={[styles.tplOption, props.selected && { borderColor: colors.primary, backgroundColor: colors.primarySoft }]}
    >
      <Txt size={24}>{props.emoji}</Txt>
      <Txt size={16} weight="700" style={{ flex: 1 }}>
        {props.label}
      </Txt>
      <Ionicons name={props.selected ? 'radio-button-on' : 'radio-button-off'} size={24} color={props.selected ? colors.primary : colors.faint} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  top: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 8 },
  close: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 20, paddingBottom: 30 },
  label: { marginTop: 22, marginBottom: 10 },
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
  idea: { minHeight: 40, paddingHorizontal: 12, borderRadius: 20, backgroundColor: colors.card, justifyContent: 'center', borderWidth: 1, borderColor: colors.border },
  emojiBtn: { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'transparent', backgroundColor: colors.card },
  colorDot: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  tplOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: TOUCH,
    paddingHorizontal: 14,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  footer: { paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.border },
  createBtn: { minHeight: TOUCH + 4, borderRadius: radius.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
});
