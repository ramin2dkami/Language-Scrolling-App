import React, { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { colors, font } from '../theme';
import { PillButton, SceneView, Txt } from '../components/ui';
import { useStore } from '../state/store';

/**
 * v1 account screen. Accounts are stored on-device only (see README: swap
 * `signIn` in src/state/store.tsx for Supabase/Firebase auth to get real accounts).
 */
export function Auth({ onDone, onSkip }: { onDone: () => void; onSkip: () => void }) {
  const { signIn } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const valid = /^\S+@\S+\.\S+$/.test(email);
  return (
    <View style={{ padding: 20, flex: 1 }}>
      <SceneView scene={{ bg: colors.yellow, chars: ['🧑🏽‍🦱', '👩🏽'], bubbles: ['¡Bienvenido!'] }} height={150} />
      <Txt style={s.h1}>Save your progress</Txt>
      <Txt style={{ color: colors.muted, marginBottom: 12 }}>A free account keeps your level, saved phrases and smart quizzes in one place.</Txt>
      <TextInput value={name} onChangeText={setName} placeholder="Your name" placeholderTextColor={colors.muted} style={s.input} autoCapitalize="words" />
      <TextInput value={email} onChangeText={setEmail} placeholder="Email" placeholderTextColor={colors.muted} style={s.input} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
      <PillButton filled label="Create free account" disabled={!valid} onPress={() => { signIn(email, name); onDone(); }} style={{ marginTop: 6 }} />
      <PillButton label="Maybe later" onPress={onSkip} style={{ marginTop: 10, borderColor: colors.line }} textStyle={{ color: colors.muted }} />
    </View>
  );
}

const s = StyleSheet.create({
  h1: { fontFamily: font.black, fontSize: 28, marginTop: 14 },
  input: { borderWidth: 2.5, borderColor: colors.line, borderRadius: 999, paddingVertical: 12, paddingHorizontal: 20, fontFamily: font.bold, fontSize: 18, color: colors.text, marginBottom: 10, backgroundColor: '#fff' },
});
