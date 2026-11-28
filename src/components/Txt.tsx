import React from 'react';
import { StyleProp, Text, TextProps, TextStyle } from 'react-native';
import { useStore } from '../store';
import { colors } from '../theme';

type Props = TextProps & {
  size?: number;
  weight?: TextStyle['fontWeight'];
  color?: string;
  center?: boolean;
  style?: StyleProp<TextStyle>;
};

/** Text that follows the user's "Text size" setting. */
export function Txt({ size = 16, weight = '400', color = colors.text, center, style, ...rest }: Props) {
  const { settings } = useStore();
  const fontSize = Math.round(size * settings.textScale);
  return (
    <Text
      {...rest}
      style={[{ fontSize, lineHeight: Math.round(fontSize * 1.35), fontWeight: weight, color }, center && { textAlign: 'center' }, style]}
    />
  );
}
