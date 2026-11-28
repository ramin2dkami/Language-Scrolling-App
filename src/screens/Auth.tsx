import React, { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { colors, font } from '../theme';
import { PillButton, SceneView, Txt } from '../components/ui';
import { useStore } from '../state/store';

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
    <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
      <SceneView scene={{ bg: colors.yellow, chars: ['🧑🏽‍🦱', '👩🏽'], bubbles: ['¡Bienvenido!', 'Let’s scroll.'] }} height={170} />
      <Txt style={s.h1}>{full ? 'Learn Spanish by scrolling' : 'Save your progress'}</Txt>
      <Txt style={{ color: colors.muted, marginBottom: 14 }}>
        {full
          ? 'Create a free account, tell us your level, and get a feed of conversations, memes, games and quizzes.'
          : 'A free account keeps your level, saved phrases and smart quizzes in one place.'}
      </Txt>
      <TextInput value={name} onChangeText={setName} placeholder="Your name" placeholderTextColor={colors.muted} style={s.input} autoCapitalize="words" />
      <TextInput value={email} onChangeText={setEmail} placeholder="Email" placeholderTextColor={colors.muted} style={s.input} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
      <PillButton filled label="Create free account" disabled={!valid} onPress={() => signIn(email, name)} style={{ marginTop: 6 }} />
      <PillButton label={full ? 'Continue as guest' : 'Maybe later'} onPress={onSkip} style={{ marginTop: 10, borderColor: colors.line }} textStyle={{ color: colors.muted }} />
      {full && <Txt style={{ color: colors.muted, textAlign: 'center', marginTop: 10, fontSize: 14 }}>Guests can scroll and try 3 interactive posts first.</Txt>}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  h1: { fontFamily: font.black, fontSize: 28, marginTop: 14 },
  input: { borderWidth: 2.5, borderColor: colors.line, borderRadius: 999, paddingVertical: 12, paddingHorizontal: 20, fontFamily: font.bold, fontSize: 18, color: colors.text, marginBottom: 10, backgroundColor: '#fff' },
});
