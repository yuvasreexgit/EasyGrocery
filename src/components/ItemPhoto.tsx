import { Image } from 'expo-image';
import React from 'react';
import { View } from 'react-native';
import { CATEGORY_BY_ID, Item } from '../data/catalog';
import { PHOTOS } from '../data/photos';
import { useStore } from '../store';
import { Txt } from './Txt';

/**
 * Item picture: the user's own photo if they took one, else the built-in photo,
 * else the emoji on a tinted circle.
 */
export function ItemPhoto({ item, size, radius }: { item: Item; size: number; radius?: number }) {
  const { userPhotos } = useStore();
  const r = radius ?? size / 2;
  const own = userPhotos[item.id];
  const builtIn = PHOTOS[item.id];

  if (own || builtIn) {
    return (
      <Image
        source={own ? { uri: own } : builtIn}
        style={{ width: size, height: size, borderRadius: r, backgroundColor: CATEGORY_BY_ID[item.category].tint }}
        contentFit="cover"
        transition={120}
        accessibilityIgnoresInvertColors
      />
    );
  }

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: r,
        backgroundColor: CATEGORY_BY_ID[item.category].tint,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Txt size={size * 0.5} style={{ lineHeight: size * 0.68 }}>
        {item.emoji}
      </Txt>
    </View>
  );
}
