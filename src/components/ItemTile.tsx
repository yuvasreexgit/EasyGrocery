import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Item } from '../data/catalog';
import { itemName, otherLang } from '../i18n';
import { useStore } from '../store';
import { colors, radius, shadow } from '../theme';
import { ItemPhoto } from './ItemPhoto';
import { Txt } from './Txt';

type Props = {
  item: Item;
  onOpen: (item: Item) => void;
  onQuickAdd: (item: Item) => void;
  width?: number | `${number}%`;
};

/** Picture card: tap to choose size/brand, tap ＋ to add the usual size straight away. */
export function ItemTile({ item, onOpen, onQuickAdd, width = '31.5%' }: Props) {
  const { lang, settings, countInList } = useStore();
  const count = countInList(item.id);

  // The ＋ button is a sibling of the main pressable (not nested), so web renders valid HTML.
  return (
    <View style={[styles.tile, { width }, count > 0 && { borderColor: colors.primary }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={itemName(item, lang)}
        onPress={() => onOpen(item)}
        style={({ pressed }) => [styles.main, pressed && styles.pressed]}
      >
      <View style={styles.photoWrap}>
        <ItemPhoto item={item} size={Math.min(84, (typeof width === 'number' ? width : 100) - 20)} radius={16} />
      </View>
      <Txt size={13.5} weight="700" center numberOfLines={3} adjustsFontSizeToFit minimumFontScale={0.75} style={styles.name}>
        {itemName(item, lang)}
      </Txt>
      {settings.showOther && !item.custom && (
        <Txt size={10.5} color={colors.subtle} center numberOfLines={1}>
          {itemName(item, otherLang(lang))}
        </Txt>
      )}

      {count > 0 && (
        <View style={styles.badge}>
          <Ionicons name="checkmark" size={12} color="#fff" />
          <Txt size={11} weight="800" color="#fff">
            {count}
          </Txt>
        </View>
      )}
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Quick add"
        hitSlop={8}
        onPress={() => onQuickAdd(item)}
        style={({ pressed }) => [styles.plus, pressed && { transform: [{ scale: 0.9 }] }]}
      >
        <Ionicons name="add" size={22} color="#fff" />
      </Pressable>
    </View>
  );
}

/** Wrapping grid of item tiles. */
export function ItemGrid(props: { items: Item[]; onOpen: (item: Item) => void; onQuickAdd: (item: Item) => void }) {
  const { width } = useWindowDimensions();
  // 3 columns: screen width minus 16px side padding and two 10px gaps.
  const tileWidth = Math.floor((Math.min(width, 640) - 32 - 20) / 3);
  return (
    <View style={styles.grid}>
      {props.items.map((item) => (
        <ItemTile key={item.id} item={item} onOpen={props.onOpen} onQuickAdd={props.onQuickAdd} width={tileWidth} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'flex-start' },
  tile: {
    minHeight: 150,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: 'transparent',
    ...shadow,
  },
  main: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 30,
    paddingHorizontal: 6,
    borderRadius: radius.lg,
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.97 }] },
  photoWrap: { marginBottom: 6 },
  name: { marginTop: 2 },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  plus: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
