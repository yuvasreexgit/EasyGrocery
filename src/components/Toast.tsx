import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { t } from '../i18n';
import { useStore } from '../store';
import { colors, radius, shadow } from '../theme';
import { Txt } from './Txt';

type ToastInput = { message: string; emoji?: string; undoable?: boolean };
const Ctx = createContext<(t: ToastInput) => void>(() => {});

/** Bottom message bar with an optional Undo button. */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const { lang, undo } = useStore();
  const insets = useSafeAreaInsets();
  const [toast, setToast] = useState<ToastInput | null>(null);
  const [anim] = useState(() => new Animated.Value(0));
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const hide = useCallback(() => {
    Animated.timing(anim, { toValue: 0, duration: 180, useNativeDriver: true }).start(() => setToast(null));
  }, [anim]);

  const show = useCallback(
    (input: ToastInput) => {
      clearTimeout(timer.current);
      setToast(input);
      Animated.spring(anim, { toValue: 1, useNativeDriver: true, friction: 8 }).start();
      timer.current = setTimeout(hide, 3500);
    },
    [anim, hide],
  );

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <Ctx.Provider value={show}>
      {children}
      {toast && (
        <Animated.View
          pointerEvents="box-none"
          style={[
            styles.wrap,
            { bottom: insets.bottom + 96, opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }] },
          ]}
        >
          <View style={styles.toast}>
            {toast.emoji ? <Txt size={22}>{toast.emoji}</Txt> : null}
            <Txt size={15} weight="600" color="#fff" style={{ flex: 1 }} numberOfLines={2}>
              {toast.message}
            </Txt>
            {toast.undoable && (
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  undo();
                  hide();
                }}
                style={styles.undoBtn}
              >
                <Txt size={14} weight="800" color={colors.text}>
                  ↩ {t('undo', lang)}
                </Txt>
              </Pressable>
            )}
          </View>
        </Animated.View>
      )}
    </Ctx.Provider>
  );
}

export const useToast = () => useContext(Ctx);

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 12, right: 12 },
  toast: {
    minHeight: 56,
    borderRadius: radius.md,
    backgroundColor: '#1C1917',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 14,
    paddingRight: 6,
    paddingVertical: 6,
    gap: 10,
    ...shadow,
  },
  undoBtn: { minHeight: 44, paddingHorizontal: 14, justifyContent: 'center', borderRadius: radius.sm, backgroundColor: colors.accent },
});
