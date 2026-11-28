import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, SectionList, Share, StyleSheet, Switch, View } from 'react-native';
import { ChoiceSheet } from '@/components/ChoiceSheet';
import { Header, HeaderPill } from '@/components/Header';
import { ItemPhoto } from '@/components/ItemPhoto';
import { useToast } from '@/components/Toast';
import { Txt } from '@/components/Txt';
import { CATEGORIES, Item, TEMPLATES } from '@/data/catalog';
import { useItemActions } from '@/hooks';
import { formatQty, itemName, Lang, otherLang, spokenQty, t } from '@/i18n';
import { successFeedback, tapFeedback, useSpeak } from '@/speech';
import { Entry, useStore } from '@/store';
import { colors, radius, shadow } from '@/theme';

type Row = { entry: Entry; item: Item };

export default function ListScreen() {
  const router = useRouter();
  const { lang, settings, activeList, getItem, dispatch, checkpoint, undo, canUndo } = useStore();
  const { addTemplate } = useItemActions();
  const speak = useSpeak();
  const toast = useToast();
  const [shopping, setShopping] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const rows = useMemo(
    () =>
      activeList.entries
        .map((entry) => ({ entry, item: getItem(entry.itemId) }))
        .filter((r): r is Row => !!r.item),
    [activeList.entries, getItem],
  );

  const sections = useMemo(
    () =>
      CATEGORIES.map((c) => ({
        cat: c,
        data: rows
          .filter((r) => r.item.category === c.id)
          .sort((a, b) => Number(a.entry.done) - Number(b.entry.done)),
      })).filter((s) => s.data.length > 0),
    [rows],
  );

  const total = rows.length;
  const bought = rows.filter((r) => r.entry.done).length;
  const toBuy = rows.filter((r) => !r.entry.done);

  const readAll = () => {
    if (!toBuy.length) return speak(t('allDone', lang), lang, true);
    speak(toBuy.map(({ item, entry }) => `${itemName(item, lang)}, ${spokenQty(entry.size, entry.count, lang)}`).join('. '), lang, true);
  };

  const share = (mode: Lang | 'both') => {
    const line = ({ item, entry }: Row, i: number) => {
      const extra = [entry.brand, entry.note].filter(Boolean).join(', ');
      const name =
        mode === 'both' ? `${item.ta}${item.custom ? '' : ` (${item.en})`}` : itemName(item, mode);
      const qty = mode === 'both' ? formatQty(entry.size, entry.count, 'ta') : formatQty(entry.size, entry.count, mode);
      return `${i + 1}. ${item.emoji} ${name} – ${qty}${extra ? ` [${extra}]` : ''}`;
    };
    const title =
      mode === 'both' ? `${t('groceryList', 'ta')} / ${t('groceryList', 'en')}` : t('groceryList', mode);
    const message = `🛒 ${title}: ${activeList.name}\n\n${toBuy.map(line).join('\n')}`;
    Share.share({ message }).catch(() => {});
  };

  const toggle = (entry: Entry) => {
    if (entry.done) tapFeedback();
    else successFeedback();
    dispatch({ type: 'toggle', key: entry.key });
    if (!entry.done && bought + 1 === total) speak(t('allDone', lang), lang);
  };

  const step = (entry: Entry, delta: 1 | -1) => {
    tapFeedback();
    if (entry.count + delta <= 0) checkpoint();
    dispatch({ type: 'step', key: entry.key, delta });
  };

  const progress = total ? bought / total : 0;

  return (
    <View style={styles.screen}>
      <Header
        emoji={activeList.emoji}
        title={activeList.name}
        subtitle={total ? `${toBuy.length} ${t('toBuy', lang)} · ${bought} ${t('bought', lang)}` : t('emptyList', lang)}
        right={<HeaderPill icon="swap-horizontal" label={t('switchList', lang)} onPress={() => router.navigate('/lists')} />}
      >
        {total > 0 && (
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${Math.round(progress * 100)}%` }]} />
          </View>
        )}
      </Header>

      {total === 0 ? (
        <EmptyState lang={lang} onTemplate={addTemplate} onShop={() => router.navigate('/')} />
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(r) => r.entry.key}
          stickySectionHeadersEnabled={false}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View>
              <View style={styles.actions}>
                <Action icon="volume-high" label={t('readList', lang)} onPress={readAll} />
                <Action icon="share-social" label={t('share', lang)} onPress={() => setShareOpen(true)} />
                <Action icon="storefront" label={t('showShop', lang)} onPress={() => router.push('/shop-view')} />
                <Action icon="arrow-undo" label={t('undo', lang)} onPress={undo} disabled={!canUndo} />
              </View>
              <View style={styles.modeRow}>
                <Ionicons name="cart" size={22} color={colors.primary} />
                <Txt size={16} weight="800" style={{ flex: 1 }}>
                  {t('shoppingMode', lang)}
                </Txt>
                <Switch
                  value={shopping}
                  onValueChange={(v) => {
                    tapFeedback();
                    setShopping(v);
                  }}
                  trackColor={{ true: colors.primary, false: colors.border }}
                  thumbColor="#fff"
                />
              </View>
            </View>
          }
          renderSectionHeader={({ section }) => (
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionDot, { backgroundColor: section.cat.color }]} />
              <Txt size={15} weight="900" color={section.cat.color}>
                {section.cat.emoji} {lang === 'ta' ? section.cat.ta : section.cat.en}
              </Txt>
              <Txt size={13} color={colors.subtle}>
                · {section.data.length}
              </Txt>
            </View>
          )}
          renderItem={({ item: row }) => (
            <EntryRow
              row={row}
              lang={lang}
              showOther={settings.showOther}
              shopping={shopping}
              onToggle={() => toggle(row.entry)}
              onStep={(d) => step(row.entry, d)}
              onOpen={() => router.push({ pathname: '/item/[id]', params: { id: row.item.id, editKey: row.entry.key } })}
              onSpeak={() =>
                speak(`${itemName(row.item, lang)}, ${spokenQty(row.entry.size, row.entry.count, lang)}`, lang, true)
              }
            />
          )}
          ListFooterComponent={
            bought > 0 ? (
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  checkpoint();
                  dispatch({ type: 'clearDone' });
                  toast({ emoji: '🧹', message: t('clearBought', lang), undoable: true });
                }}
                style={styles.clearBtn}
              >
                <Ionicons name="trash-outline" size={20} color={colors.danger} />
                <Txt size={16} weight="800" color={colors.danger}>
                  {t('clearBought', lang)} ({bought})
                </Txt>
              </Pressable>
            ) : undefined
          }
        />
      )}

      <ChoiceSheet
        visible={shareOpen}
        title={t('shareAs', lang)}
        cancelLabel={t('cancel', lang)}
        onClose={() => setShareOpen(false)}
        choices={[
          { emoji: '🔤', label: t('both', lang), onPress: () => share('both') },
          { emoji: 'அ', label: t('tamil', lang), onPress: () => share('ta') },
          { emoji: 'A', label: t('english', lang), onPress: () => share('en') },
        ]}
      />
    </View>
  );
}

function EntryRow(props: {
  row: Row;
  lang: Lang;
  showOther: boolean;
  shopping: boolean;
  onToggle: () => void;
  onStep: (d: 1 | -1) => void;
  onOpen: () => void;
  onSpeak: () => void;
}) {
  const { row, lang, shopping } = props;
  const { entry, item } = row;
  const details = [formatQty(entry.size, entry.count, lang), entry.brand].filter(Boolean).join(' · ');

  // Buttons are siblings (not nested) so web renders valid HTML.
  return (
    <View style={[styles.row, entry.done && styles.rowDone, shopping && styles.rowShopping]}>
      <Pressable
        onPress={props.onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: entry.done }}
        accessibilityLabel={itemName(item, lang)}
        hitSlop={6}
        style={[styles.check, shopping && styles.checkBig, entry.done && styles.checkOn]}
      >
        {entry.done && <Ionicons name="checkmark" size={shopping ? 30 : 24} color="#fff" />}
      </Pressable>

      <Pressable
        onPress={shopping ? props.onToggle : props.onOpen}
        accessibilityRole="button"
        accessibilityLabel={itemName(item, lang)}
        style={styles.rowMain}
      >
      <ItemPhoto item={item} size={shopping ? 64 : 52} radius={12} />

      <View style={{ flex: 1 }}>
        <Txt size={shopping ? 19 : 16.5} weight="800" numberOfLines={2} style={entry.done && styles.strike}>
          {itemName(item, lang)}
        </Txt>
        {props.showOther && !item.custom && (
          <Txt size={12} color={colors.subtle} numberOfLines={1}>
            {itemName(item, otherLang(lang))}
          </Txt>
        )}
        <Txt size={shopping ? 16 : 14} weight="700" color={entry.done ? colors.done : colors.primary}>
          {details}
        </Txt>
        {entry.note ? (
          <Txt size={12.5} color={colors.subtle} numberOfLines={2}>
            📝 {entry.note}
          </Txt>
        ) : null}
      </View>
      </Pressable>

      {shopping ? (
        <Pressable onPress={props.onSpeak} hitSlop={8} style={styles.speakBtn} accessibilityLabel="Hear">
          <Ionicons name="volume-medium" size={22} color={colors.primary} />
        </Pressable>
      ) : (
        <View style={styles.stepper}>
          <Pressable onPress={() => props.onStep(-1)} style={styles.stepBtn} accessibilityLabel="minus" hitSlop={4}>
            <Ionicons name={entry.count <= 1 ? 'trash-outline' : 'remove'} size={20} color={entry.count <= 1 ? colors.danger : colors.text} />
          </Pressable>
          <Txt size={17} weight="900" style={{ minWidth: 22, textAlign: 'center' }}>
            {entry.count}
          </Txt>
          <Pressable onPress={() => props.onStep(1)} style={styles.stepBtn} accessibilityLabel="plus" hitSlop={4}>
            <Ionicons name="add" size={20} color={colors.text} />
          </Pressable>
        </View>
      )}
    </View>
  );
}

function Action(props: { icon: React.ComponentProps<typeof Ionicons>['name']; label: string; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={props.label}
      disabled={props.disabled}
      onPress={() => {
        tapFeedback();
        props.onPress();
      }}
      style={({ pressed }) => [styles.action, props.disabled && { opacity: 0.35 }, pressed && { transform: [{ scale: 0.96 }] }]}
    >
      <View style={styles.actionIcon}>
        <Ionicons name={props.icon} size={24} color={colors.primary} />
      </View>
      <Txt size={12} weight="800" center numberOfLines={2}>
        {props.label}
      </Txt>
    </Pressable>
  );
}

function EmptyState({ lang, onTemplate, onShop }: { lang: Lang; onTemplate: (id: string) => void; onShop: () => void }) {
  return (
    <View style={styles.empty}>
      <Txt size={72}>🧺</Txt>
      <Txt size={22} weight="900" center>
        {t('emptyList', lang)}
      </Txt>
      <Txt size={15} color={colors.subtle} center>
        {t('emptyListHint', lang)}
      </Txt>
      <View style={styles.emptyTemplates}>
        {TEMPLATES.slice(0, 4).map((tpl) => (
          <Pressable
            key={tpl.id}
            onPress={() => onTemplate(tpl.id)}
            style={[styles.emptyTpl, { backgroundColor: tpl.color }]}
            accessibilityRole="button"
          >
            <Txt size={24}>{tpl.emoji}</Txt>
            <Txt size={14} weight="800" color="#fff" numberOfLines={1}>
              {lang === 'ta' ? tpl.ta : tpl.en}
            </Txt>
          </Pressable>
        ))}
      </View>
      <Pressable onPress={onShop} style={styles.shopBtn} accessibilityRole="button">
        <Ionicons name="storefront" size={22} color="#fff" />
        <Txt size={17} weight="900" color="#fff">
          {t('goShop', lang)}
        </Txt>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  progressTrack: { height: 10, borderRadius: 5, backgroundColor: 'rgba(255,255,255,0.25)', overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 5, backgroundColor: colors.accent },
  listContent: { padding: 16, paddingBottom: 140 },
  actions: { flexDirection: 'row', gap: 8 },
  action: {
    flex: 1,
    minHeight: 86,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    padding: 6,
    ...shadow,
  },
  actionIcon: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  modeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
    paddingHorizontal: 14,
    minHeight: 56,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 20, marginBottom: 8 },
  sectionDot: { width: 4, height: 20, borderRadius: 2 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    marginBottom: 8,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    ...shadow,
  },
  rowShopping: { paddingVertical: 16 },
  rowMain: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 48 },
  rowDone: { backgroundColor: '#F1EEE8', shadowOpacity: 0 },
  check: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2.5,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBig: { width: 48, height: 48, borderRadius: 24, borderWidth: 3 },
  checkOn: { backgroundColor: colors.primary },
  strike: { textDecorationLine: 'line-through', color: colors.done },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 2, backgroundColor: colors.accentSoft, borderRadius: 22, padding: 3 },
  stepBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  speakBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  clearBtn: {
    marginTop: 12,
    minHeight: 56,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: '#FCA5A5',
    backgroundColor: colors.dangerSoft,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  empty: { flex: 1, alignItems: 'center', padding: 24, paddingTop: 36, gap: 10 },
  emptyTemplates: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 10 },
  emptyTpl: {
    width: '47%',
    minHeight: 64,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
  },
  shopBtn: {
    marginTop: 14,
    minHeight: 58,
    paddingHorizontal: 26,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});
