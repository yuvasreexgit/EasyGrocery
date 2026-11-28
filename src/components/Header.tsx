import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { gradients, radius } from '../theme';
import { Txt } from './Txt';

type Props = {
  title: string;
  subtitle?: string;
  emoji?: string;
  back?: boolean;
  colors?: readonly [string, string, ...string[]];
  right?: React.ReactNode;
  children?: React.ReactNode;
};

/** Curved gradient header used on every main screen. */
export function Header({ title, subtitle, emoji, back, colors = gradients.header, right, children }: Props) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  return (
    <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.header, { paddingTop: insets.top + 10 }]}>
      <View style={styles.row}>
        {back && (
          <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={() => router.back()} style={styles.iconBtn}>
            <Ionicons name="chevron-back" size={26} color="#fff" />
          </Pressable>
        )}
        {emoji ? <Txt size={30}>{emoji}</Txt> : null}
        <View style={{ flex: 1 }}>
          <Txt size={22} weight="900" color="#fff" numberOfLines={2}>
            {title}
          </Txt>
          {subtitle ? (
            <Txt size={14} color="rgba(255,255,255,0.88)" numberOfLines={2}>
              {subtitle}
            </Txt>
          ) : null}
        </View>
        {right}
      </View>
      {children}
    </LinearGradient>
  );
}

export function HeaderPill(props: { label: string; icon?: React.ComponentProps<typeof Ionicons>['name']; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={props.onPress} style={({ pressed }) => [styles.pill, pressed && { opacity: 0.75 }]}>
      {props.icon && <Ionicons name={props.icon} size={16} color="#fff" />}
      <Txt size={13} weight="800" color="#fff">
        {props.label}
      </Txt>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingBottom: 18,
    borderBottomLeftRadius: radius.xl,
    borderBottomRightRadius: radius.xl,
    gap: 14,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
  },
});
