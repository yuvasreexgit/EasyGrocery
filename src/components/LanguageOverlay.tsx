import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Lang } from '../i18n';
import { speakRaw, successFeedback } from '../speech';
import { useStore } from '../store';
import { colors, gradients, radius, shadow } from '../theme';

const OPTIONS: { lang: Lang; letter: string; label: string; sub: string; welcome: string }[] = [
  { lang: 'ta', letter: 'அ', label: 'தமிழ்', sub: 'Tamil', welcome: 'வணக்கம்! படங்களைத் தொட்டு பொருட்களைச் சேர்க்கவும்.' },
  { lang: 'en', letter: 'A', label: 'English', sub: 'ஆங்கிலம்', welcome: 'Welcome! Tap the pictures to add items.' },
];

/** First launch: pick a language without needing to read English. */
export function LanguageOverlay() {
  const { dispatch } = useStore();

  return (
    <LinearGradient colors={gradients.header} style={StyleSheet.absoluteFill}>
      <View style={styles.container}>
        <View style={styles.logo}>
          <Text style={{ fontSize: 64 }}>🛒</Text>
        </View>
        <Text style={styles.title}>எளிய மளிகை</Text>
        <Text style={styles.subtitle}>Easy Grocery</Text>
        <Text style={styles.ask}>மொழியைத் தேர்ந்தெடுக்கவும் · Choose language</Text>
        {OPTIONS.map((o) => (
          <Pressable
            key={o.lang}
            accessibilityRole="button"
            accessibilityLabel={o.label}
            onPress={() => {
              successFeedback();
              speakRaw(o.welcome, o.lang);
              dispatch({ type: 'settings', patch: { lang: o.lang } });
            }}
            style={({ pressed }) => [styles.option, pressed && { transform: [{ scale: 0.97 }] }]}
          >
            <View style={styles.letterWrap}>
              <Text style={styles.letter}>{o.letter}</Text>
            </View>
            <View>
              <Text style={styles.label}>{o.label}</Text>
              <Text style={styles.sub}>{o.sub}</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 14 },
  logo: { width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 34, fontWeight: '900', color: '#fff', marginTop: 8 },
  subtitle: { fontSize: 18, fontWeight: '600', color: 'rgba(255,255,255,0.85)', marginTop: -8 },
  ask: { fontSize: 15, color: 'rgba(255,255,255,0.9)', marginTop: 18, marginBottom: 6, textAlign: 'center' },
  option: {
    width: '100%',
    maxWidth: 380,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: radius.lg,
    backgroundColor: '#fff',
    ...shadow,
  },
  letterWrap: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  letter: { fontSize: 34, fontWeight: '900', color: colors.primary },
  label: { fontSize: 28, fontWeight: '800', color: colors.text },
  sub: { fontSize: 14, color: colors.subtle },
});
