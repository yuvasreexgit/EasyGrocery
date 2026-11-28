import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChoiceSheet } from '@/components/ChoiceSheet';
import { ItemPhoto } from '@/components/ItemPhoto';
import { useToast } from '@/components/Toast';
import { deleteItemPhoto, pickItemPhoto } from '@/photoPicker';
import { Txt } from '@/components/Txt';
import { CATEGORY_BY_ID } from '@/data/catalog';
import { formatQty, formatSize, itemName, otherLang, t } from '@/i18n';
import { successFeedback, tapFeedback, useSpeak } from '@/speech';
import { useStore } from '@/store';
import { colors, radius, TOUCH } from '@/theme';

/** Bottom sheet: choose size, brand, count and note, then add (or update) the item. */
export default function ItemSheet() {
  const { id, editKey } = useLocalSearchParams<{ id: string; editKey?: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { lang, settings, activeList, getItem, lastPick, userPhotos, checkpoint, dispatch } = useStore();
  const speak = useSpeak();
  const toast = useToast();

  const item = getItem(id);
  const existing = editKey ? activeList.entries.find((e) => e.key === editKey) : undefined;
  const last = lastPick[id];

  const [size, setSize] = useState(() => {
    if (existing) return existing.size;
    if (last && item?.sizes.includes(last.size)) return last.size;
    return item?.defaultSize ?? '1pc';
  });
  const [brand, setBrand] = useState<string | undefined>(existing?.brand ?? last?.brand);
  const [count, setCount] = useState(existing?.count ?? 1);
  const [note, setNote] = useState(existing?.note ?? '');
  const [photoMenu, setPhotoMenu] = useState(false);
  const ownPhoto = userPhotos[id];

  const changePhoto = async (source: 'camera' | 'library') => {
    try {
      const uri = await pickItemPhoto(source);
      if (!uri) return;
      if (ownPhoto) deleteItemPhoto(ownPhoto);
      dispatch({ type: 'setPhoto', itemId: id, uri });
      successFeedback();
      toast({ emoji: '📷', message: t('photoSaved', lang) });
    } catch {
      // Picker unavailable (e.g. no camera): leave the photo as is.
    }
  };

  useEffect(() => {
    if (item) speak(itemName(item, lang), lang);
    // Speak once when the sheet opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!item) return null;
  const cat = CATEGORY_BY_ID[item.category];
  const name = itemName(item, lang);

  const submit = () => {
    checkpoint();
    dispatch({
      type: 'add',
      input: { itemId: item.id, size, brand, count, note: note.trim() || undefined },
      replaceKey: existing?.key,
    });
    successFeedback();
    speak(`${name}, ${formatSize(size, lang)}`, lang);
    toast({ emoji: item.emoji, message: `${name} · ${formatQty(size, count, lang)} ${t('added', lang)}`, undoable: true });
    router.back();
  };

  const remove = () => {
    if (!existing) return;
    checkpoint();
    dispatch({ type: 'remove', key: existing.key });
    toast({ emoji: item.emoji, message: `${name} ${t('removed', lang)}`, undoable: true });
    router.back();
  };

  return (
    <View style={styles.sheet}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Title */}
        <View style={styles.top}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('changePhoto', lang)}
            onPress={() => setPhotoMenu(true)}
            style={({ pressed }) => pressed && { opacity: 0.8 }}
          >
            <ItemPhoto item={item} size={108} radius={24} />
            <View style={styles.cameraBadge}>
              <Ionicons name="camera" size={18} color="#fff" />
            </View>
          </Pressable>
          <View style={{ flex: 1 }}>
            <Txt size={24} weight="900">
              {name}
            </Txt>
            {settings.showOther && !item.custom && (
              <Txt size={15} color={colors.subtle}>
                {itemName(item, otherLang(lang))}
              </Txt>
            )}
            <Txt size={12.5} color={cat.color} weight="700" style={{ marginTop: 2 }}>
              {lang === 'ta' ? cat.ta : cat.en}
            </Txt>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Hear name"
            onPress={() => speak(name, lang, true)}
            style={styles.speakBtn}
          >
            <Ionicons name="volume-high" size={26} color={colors.primary} />
          </Pressable>
        </View>

        {/* Size */}
        <Label icon="resize" text={t('size', lang)} />
        <View style={styles.chips}>
          {item.sizes.map((s) => (
            <Chip key={s} label={formatSize(s, lang)} selected={s === size} onPress={() => { tapFeedback(); setSize(s); speak(formatSize(s, lang), lang); }} big />
          ))}
        </View>

        {/* Brand */}
        {item.brands?.length ? (
          <>
            <Label icon="pricetag" text={t('brand', lang)} />
            <View style={styles.chips}>
              <Chip label={t('anyBrand', lang)} selected={!brand} onPress={() => { tapFeedback(); setBrand(undefined); }} />
              {item.brands.map((b) => (
                <Chip key={b} label={b} selected={brand === b} onPress={() => { tapFeedback(); setBrand(b); speak(b, 'en'); }} />
              ))}
            </View>
          </>
        ) : null}

        {/* Count */}
        <Label icon="layers" text={t('howMany', lang)} />
        <View style={styles.stepper}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="minus"
            onPress={() => { tapFeedback(); setCount((c) => Math.max(1, c - 1)); }}
            style={[styles.stepBtn, count <= 1 && { opacity: 0.4 }]}
          >
            <Ionicons name="remove" size={30} color={colors.text} />
          </Pressable>
          <View style={styles.stepValue}>
            <Txt size={34} weight="900">
              {count}
            </Txt>
            <Txt size={13} color={colors.subtle}>
              {formatQty(size, count, lang)}
            </Txt>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="plus"
            onPress={() => { tapFeedback(); setCount((c) => c + 1); }}
            style={styles.stepBtn}
          >
            <Ionicons name="add" size={30} color={colors.text} />
          </Pressable>
        </View>

        {/* Note */}
        <Label icon="create" text={t('note', lang)} />
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder={t('notePlaceholder', lang)}
          placeholderTextColor={colors.faint}
          style={[styles.note, { fontSize: 16 * settings.textScale }]}
          maxLength={80}
        />

        <View style={styles.listInfo}>
          <Txt size={13} color={colors.subtle}>
            {t('addingTo', lang)}:
          </Txt>
          <Txt size={13} weight="800">
            {activeList.emoji} {activeList.name}
          </Txt>
        </View>
      </ScrollView>

      {/* Actions */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        {existing && (
          <Pressable accessibilityRole="button" onPress={remove} style={styles.removeBtn}>
            <Ionicons name="trash-outline" size={22} color={colors.danger} />
          </Pressable>
        )}
        <Pressable accessibilityRole="button" onPress={submit} style={({ pressed }) => [styles.addBtn, pressed && { opacity: 0.85 }]}>
          <Ionicons name={existing ? 'checkmark-circle' : 'add-circle'} size={26} color="#fff" />
          <Txt size={18} weight="900" color="#fff">
            {existing ? t('update', lang) : t('addToList', lang)}
          </Txt>
        </Pressable>
      </View>

      <ChoiceSheet
        visible={photoMenu}
        title={`${t('photo', lang)}: ${name}`}
        cancelLabel={t('cancel', lang)}
        onClose={() => setPhotoMenu(false)}
        choices={[
          { emoji: '📷', label: t('takePhoto', lang), onPress: () => changePhoto('camera') },
          { emoji: '🖼️', label: t('choosePhoto', lang), onPress: () => changePhoto('library') },
          ...(ownPhoto
            ? [
                {
                  emoji: '↩️',
                  label: t('removePhoto', lang),
                  onPress: () => {
                    deleteItemPhoto(ownPhoto);
                    dispatch({ type: 'setPhoto', itemId: id, uri: null });
                  },
                },
              ]
            : []),
        ]}
      />
    </View>
  );
}

function Label({ icon, text }: { icon: React.ComponentProps<typeof Ionicons>['name']; text: string }) {
  return (
    <View style={styles.label}>
      <Ionicons name={icon} size={16} color={colors.subtle} />
      <Txt size={14} weight="800" color={colors.subtle}>
        {text}
      </Txt>
    </View>
  );
}

function Chip({ label, selected, onPress, big }: { label: string; selected: boolean; onPress: () => void; big?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.chip, big && styles.chipBig, selected && styles.chipOn]}
    >
      {selected && <Ionicons name="checkmark" size={16} color="#fff" />}
      <Txt size={big ? 16 : 14} weight="800" color={selected ? '#fff' : colors.text}>
        {label}
      </Txt>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  sheet: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 20, paddingBottom: 24 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 6 },
  cameraBadge: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    borderWidth: 3,
    borderColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  speakBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 22, marginBottom: 10 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 22,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  chipBig: { minHeight: 52, paddingHorizontal: 18, borderRadius: 26 },
  chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  stepBtn: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.accentSoft, alignItems: 'center', justifyContent: 'center' },
  stepValue: { alignItems: 'center' },
  note: {
    minHeight: 52,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    color: colors.text,
  },
  listInfo: { flexDirection: 'row', gap: 6, justifyContent: 'center', marginTop: 18 },
  footer: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.bg,
  },
  removeBtn: {
    width: TOUCH + 4,
    minHeight: TOUCH + 4,
    borderRadius: radius.md,
    backgroundColor: colors.dangerSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtn: {
    flex: 1,
    minHeight: TOUCH + 4,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
});
