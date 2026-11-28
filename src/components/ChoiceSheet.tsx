import React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, TOUCH } from '../theme';
import { Txt } from './Txt';

export type Choice = { label: string; emoji?: string; danger?: boolean; onPress: () => void };

/** Simple bottom sheet with big buttons. Works on iOS and web (unlike Alert on web). */
export function ChoiceSheet(props: { visible: boolean; title: string; choices: Choice[]; cancelLabel: string; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={props.visible} transparent animationType="fade" onRequestClose={props.onClose}>
      <View style={styles.backdrop}>
        <Pressable style={StyleSheet.absoluteFill} onPress={props.onClose} accessibilityLabel={props.cancelLabel} />
        <View style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}>
          <View style={styles.grabber} />
          <Txt size={19} weight="800" center style={{ marginBottom: 12 }}>
            {props.title}
          </Txt>
          {props.choices.map((c) => (
            <Pressable
              key={c.label}
              accessibilityRole="button"
              onPress={() => {
                props.onClose();
                c.onPress();
              }}
              style={({ pressed }) => [styles.choice, c.danger && styles.danger, pressed && { opacity: 0.7 }]}
            >
              {c.emoji ? <Txt size={22}>{c.emoji}</Txt> : null}
              <Txt size={17} weight="700" color={c.danger ? colors.danger : colors.text}>
                {c.label}
              </Txt>
            </Pressable>
          ))}
          <Pressable accessibilityRole="button" onPress={props.onClose} style={styles.cancel}>
            <Txt size={16} weight="700" color={colors.subtle}>
              {props.cancelLabel}
            </Txt>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'flex-end' },
  sheet: { backgroundColor: colors.bg, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, padding: 16, gap: 10 },
  grabber: { alignSelf: 'center', width: 44, height: 5, borderRadius: 3, backgroundColor: colors.border, marginBottom: 6 },
  choice: {
    minHeight: TOUCH,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  danger: { backgroundColor: colors.dangerSoft, borderColor: '#FCA5A5' },
  cancel: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
});
