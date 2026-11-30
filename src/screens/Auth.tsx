import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, font } from '../theme';
import { PillButton, Txt } from '../components/ui';
import { Icon } from '../components/Icon';
import { useStore } from '../state/store';

const STICKERS: { e: string; x: number; y: number; r: number; size: number; bg: string }[] = [
  { e: '🌮', x: 6, y: 10, r: -10, size: 44, bg: '#fff' },
  { e: '👋', x: 150, y: 0, r: 8, size: 52, bg: colors.sun },
  { e: '🎧', x: 262, y: 22, r: -6, size: 40, bg: '#fff' },
  { e: '💬', x: 60, y: 82, r: 7, size: 40, bg: colors.pink },
  { e: '🧩', x: 224, y: 92, r: -9, size: 44, bg: '#fff' },
];

/**
 * Welcome + sign-up. After a successful sign-up the app shows onboarding
 * (variety, level, topics). Accounts are stored on-device only in v1 (see
 * README: swap `signIn` in src/state/store.tsx for Supabase/Firebase auth).
 */
export function Auth({ onSkip, full }: { onSkip: () => void; full?: boolean }) {
  const { signIn } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const valid = /^\S+@\S+\.\S+$/.test(email);
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" style={{ backgroundColor: colors.cobalt }}>
      <View style={s.field}>
        <View style={s.brand}>
          <View style={s.mark}><Icon name="logo" size={22} color={colors.cobalt} filled stroke={1.5} /></View>
          <Text style={s.brandText}>Language Scroll</Text>
        </View>
        <Text style={s.h1} accessibilityRole="header">{full ? 'Learn Spanish by scrolling.' : 'Save your progress.'}</Text>
        {full && (
          <View style={s.stickers} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {STICKERS.map((st) => (
              <View key={st.e} style={[s.sticker, { left: st.x, top: st.y, width: st.size + 24, height: st.size + 24, borderRadius: (st.size + 24) / 2, backgroundColor: st.bg, transform: [{ rotate: `${st.r}deg` }] }]}>
                <Text style={{ fontSize: st.size, lineHeight: st.size * 1.2 }}>{st.e}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
      <View style={s.sheet}>
        <Txt style={s.lede}>
          {full
            ? 'Conversations, memes, games and quizzes at your level. Fundamentals first, never forced.'
            : 'A free account keeps your level, saved phrases and smart quizzes in one place.'}
        </Txt>
        <TextInput value={name} onChangeText={setName} placeholder="Your name" accessibilityLabel="Your name" placeholderTextColor={colors.muted} style={s.input} autoCapitalize="words" />
        <TextInput value={email} onChangeText={setEmail} placeholder="Email" accessibilityLabel="Email" placeholderTextColor={colors.muted} style={s.input} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
        <PillButton filled label="Create free account" disabled={!valid} onPress={() => signIn(email, name)} style={{ marginTop: 4 }} />
        <PillButton label={full ? 'Continue as guest' : 'Maybe later'} onPress={onSkip} style={{ marginTop: 10, borderColor: colors.line }} textStyle={{ color: colors.muted }} />
        {full && <Txt style={s.fine}>Guests can scroll and try 3 interactive posts first.</Txt>}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  field: { backgroundColor: colors.cobalt, paddingHorizontal: 22, paddingTop: 24, paddingBottom: 40 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  mark: { width: 36, height: 36, borderRadius: 11, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-6deg' }] },
  brandText: { fontFamily: font.black, fontSize: 20, color: '#fff', letterSpacing: -0.3 },
  h1: { fontFamily: font.black, fontSize: 46, lineHeight: 48, letterSpacing: -1.2, color: '#fff', marginTop: 30 },
  stickers: { height: 170, marginTop: 24 },
  sticker: { position: 'absolute', alignItems: 'center', justifyContent: 'center', shadowColor: colors.ink, shadowOpacity: 0.25, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  sheet: { flexGrow: 1, backgroundColor: colors.paper, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 22, paddingBottom: 36, marginTop: -22 },
  lede: { color: colors.muted, marginBottom: 18, lineHeight: 24 },
  input: { borderWidth: 2, borderColor: colors.line, borderRadius: 18, minHeight: 54, paddingHorizontal: 18, fontFamily: font.bold, fontSize: 17, color: colors.ink, marginBottom: 10, backgroundColor: '#fff' },
  fine: { color: colors.muted, textAlign: 'center', marginTop: 16, fontSize: 14 },
});
