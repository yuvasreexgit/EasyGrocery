import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';
import { useCallback } from 'react';
import { Platform } from 'react-native';
import { Lang } from './i18n';
import { useStore } from './store';

const VOICE_LANG: Record<Lang, string> = { ta: 'ta-IN', en: 'en-IN' };

export function speakRaw(text: string, lang: Lang, slow = false) {
  Speech.stop();
  Speech.speak(text, { language: VOICE_LANG[lang], rate: slow ? 0.7 : 0.95 });
}

/** Speak using the user's settings (voice on/off and speed). `force` speaks even when voice is off. */
export function useSpeak() {
  const { settings } = useStore();
  return useCallback(
    (text: string, lang: Lang, force = false) => {
      if (!settings.speak && !force) return;
      speakRaw(text, lang, settings.slowVoice);
    },
    [settings.speak, settings.slowVoice],
  );
}

export function tapFeedback() {
  if (Platform.OS === 'web') return;
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
}

export function successFeedback() {
  if (Platform.OS === 'web') return;
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
}
