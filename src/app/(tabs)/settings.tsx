import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { ChoiceSheet } from '@/components/ChoiceSheet';
import { Header } from '@/components/Header';
import { Txt } from '@/components/Txt';
import { t } from '@/i18n';
import { speakRaw, tapFeedback } from '@/speech';
import { Settings, useStore } from '@/store';
import { colors, radius, shadow } from '@/theme';

export default function SettingsScreen() {
  const router = useRouter();
  const { lang, settings, customItems, dispatch } = useStore();
  const [confirmReset, setConfirmReset] = useState(false);

  const set = (patch: Partial<Settings>) => {
    tapFeedback();
    dispatch({ type: 'settings', patch });
  };

  return (
    <View style={styles.screen}>
      <Header title={t('tabSettings', lang)} subtitle={t('appName', lang)} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card icon="language" title={t('language', lang)}>
          <Segmented
            options={[
              { label: 'அ  தமிழ்', value: 'ta' },
              { label: 'A  English', value: 'en' },
            ]}
            value={lang}
            onChange={(v) => {
              set({ lang: v as 'ta' | 'en' });
              speakRaw(v === 'ta' ? 'தமிழ்' : 'English', v as 'ta' | 'en');
            }}
          />
        </Card>

        <Card icon="text" title={t('textSize', lang)}>
          <Segmented
            options={[
              { label: 'A', value: '1', size: 15 },
              { label: 'A+', value: '1.15', size: 18 },
              { label: 'A++', value: '1.3', size: 21 },
            ]}
            value={String(settings.textScale)}
            onChange={(v) => set({ textScale: Number(v) })}
          />
        </Card>

        <Card icon="volume-high" title={t('voice', lang)} right={<Toggle value={settings.speak} onChange={(v) => set({ speak: v })} />}>
          {settings.speak && (
            <>
              <Txt size={14} weight="700" color={colors.subtle} style={{ marginBottom: 8 }}>
                {t('voiceSpeed', lang)}
              </Txt>
              <Segmented
                options={[
                  { label: `🐢  ${t('slow', lang)}`, value: 'slow' },
                  { label: `🚶  ${t('normal', lang)}`, value: 'normal' },
                ]}
                value={settings.slowVoice ? 'slow' : 'normal'}
                onChange={(v) => {
                  set({ slowVoice: v === 'slow' });
                  speakRaw(lang === 'ta' ? 'வணக்கம்' : 'Hello', lang, v === 'slow');
                }}
              />
            </>
          )}
        </Card>

        <Card icon="swap-vertical" title={t('showOther', lang)} right={<Toggle value={settings.showOther} onChange={(v) => set({ showOther: v })} />} />

        <Card icon="create" title={`${t('myItems', lang)} (${customItems.length})`}>
          {customItems.map((i) => (
            <View key={i.id} style={styles.customRow}>
              <Txt size={24}>{i.emoji}</Txt>
              <Txt size={16} weight="700" style={{ flex: 1 }}>
                {i.en}
              </Txt>
              <Pressable
                onPress={() => dispatch({ type: 'deleteCustom', id: i.id })}
                hitSlop={8}
                style={styles.trash}
                accessibilityLabel={t('delete', lang)}
              >
                <Ionicons name="trash-outline" size={20} color={colors.danger} />
              </Pressable>
            </View>
          ))}
          <Pressable style={styles.addOwn} onPress={() => router.push('/custom-item')} accessibilityRole="button">
            <Ionicons name="add-circle" size={22} color={colors.primary} />
            <Txt size={16} weight="800" color={colors.primary}>
              {t('addOwn', lang)}
            </Txt>
          </Pressable>
        </Card>

        <Pressable style={styles.linkRow} onPress={() => router.push('/credits')} accessibilityRole="button">
          <View style={styles.cardIcon}>
            <Ionicons name="images" size={20} color={colors.primary} />
          </View>
          <Txt size={16} weight="800" style={{ flex: 1 }}>
            {t('photoCredits', lang)}
          </Txt>
          <Ionicons name="chevron-forward" size={20} color={colors.faint} />
        </Pressable>

        <Pressable style={styles.reset} onPress={() => setConfirmReset(true)} accessibilityRole="button">
          <Ionicons name="refresh-circle" size={22} color={colors.danger} />
          <Txt size={16} weight="800" color={colors.danger}>
            {t('resetApp', lang)}
          </Txt>
        </Pressable>

        <Txt size={12} color={colors.faint} center style={{ marginTop: 16 }}>
          Easy Grocery · v1.0
        </Txt>
      </ScrollView>

      <ChoiceSheet
        visible={confirmReset}
        title={t('resetConfirm', lang)}
        cancelLabel={t('cancel', lang)}
        onClose={() => setConfirmReset(false)}
        choices={[{ emoji: '🗑️', label: t('resetApp', lang), danger: true, onPress: () => dispatch({ type: 'reset' }) }]}
      />
    </View>
  );
}

function Card(props: { icon: React.ComponentProps<typeof Ionicons>['name']; title: string; right?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHead}>
        <View style={styles.cardIcon}>
          <Ionicons name={props.icon} size={20} color={colors.primary} />
        </View>
        <Txt size={16} weight="800" style={{ flex: 1 }}>
          {props.title}
        </Txt>
        {props.right}
      </View>
      {props.children ? <View style={{ marginTop: 12 }}>{props.children}</View> : null}
    </View>
  );
}

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return <Switch value={value} onValueChange={onChange} trackColor={{ true: colors.primary, false: colors.border }} thumbColor="#fff" />;
}

function Segmented(props: { options: { label: string; value: string; size?: number }[]; value: string; onChange: (v: string) => void }) {
  return (
    <View style={styles.segment}>
      {props.options.map((o) => {
        const on = o.value === props.value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            onPress={() => props.onChange(o.value)}
            style={[styles.segBtn, on && styles.segOn]}
          >
            <Txt size={o.size ?? 15} weight="800" color={on ? '#fff' : colors.text}>
              {o.label}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, paddingBottom: 140, gap: 12 },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, padding: 14, ...shadow },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  cardIcon: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  segment: { flexDirection: 'row', gap: 6, backgroundColor: colors.bg, borderRadius: radius.md, padding: 4 },
  segBtn: { flex: 1, minHeight: 48, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center' },
  segOn: { backgroundColor: colors.primary },
  customRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border },
  trash: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.dangerSoft, alignItems: 'center', justifyContent: 'center' },
  addOwn: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48, marginTop: 6 },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 64,
    paddingHorizontal: 14,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    ...shadow,
  },
  reset: {
    minHeight: 56,
    borderRadius: radius.md,
    backgroundColor: colors.dangerSoft,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
  },
});
