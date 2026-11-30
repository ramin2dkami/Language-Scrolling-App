import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { colors, font } from '../theme';
import { Card, PillButton, Txt } from '../components/ui';
import { useStore } from '../state/store';
import { averageScore, currentAttempts, levelUpNudge, weakConcepts } from '../state/progress';
import { vocabById } from '../content/vocab';
import { LEVELS } from '../types';
import { GUEST_FREE_ANSWERS } from '../state/types';

export function Profile({ onAuth }: { onAuth: () => void }) {
  const s = useStore();
  const mine = currentAttempts(s.attempts, s.levelChangedAt);
  const avg = averageScore(mine);
  const overall = averageScore(s.attempts);
  const nudge = levelUpNudge(s.attempts, s.level, s.levelChangedAt);
  const weak = weakConcepts(s.attempts).map((c) => vocabById(c)?.es ?? c.replace('phrase:', '')).slice(0, 6);
  const idx = LEVELS.indexOf(s.level);
  return (
    <ScrollView contentContainerStyle={{ padding: 14 }}>
      <Txt style={st.h1}>Profile</Txt>

      <Txt style={st.section}>About you</Txt>
      <Card>
        {s.user ? (
          <>
            <Txt style={st.name}>{s.user.name || 'Learner'}</Txt>
            <Txt style={{ color: colors.muted }}>{s.user.email}</Txt>
          </>
        ) : (
          <>
            <Txt style={st.name}>Guest</Txt>
            <Txt style={{ color: colors.muted }}>{Math.min(s.guestAnswers, GUEST_FREE_ANSWERS)} of {GUEST_FREE_ANSWERS} free practice posts used.</Txt>
            <PillButton filled label="Create free account" onPress={onAuth} style={{ marginTop: 12 }} />
          </>
        )}
        <Txt style={{ marginTop: 8 }}>{s.variety === 'mexico' ? '🇲🇽 Mexico' : '🇪🇸 Spain'} Spanish · Level {s.level}</Txt>
      </Card>

      <Txt style={st.section}>Your progress</Txt>
      <Card>
        <Txt style={st.h2}>Level track</Txt>
        <View style={st.track}>
          {LEVELS.map((l, i) => (
            <View key={l} style={[st.step, i <= idx && st.stepOn]}>
              <Txt style={[st.stepText, i <= idx && { color: '#fff' }]}>{l}</Txt>
            </View>
          ))}
        </View>
        <View style={st.statRow}>
          <Stat label={`Avg score at ${s.level}`} value={avg === null ? '—' : `${avg}%`} />
          <Stat label="Overall" value={overall === null ? '—' : `${overall}%`} />
          <Stat label="Answers" value={String(s.attempts.length)} />
        </View>
        <View style={st.bar}><View style={[st.barFill, { width: `${avg ?? 0}%` }]} /></View>
        <Txt style={{ color: colors.muted, marginTop: 6 }}>
          {nudge ? `🚀 You're ready for ${nudge.next}!` : `Aim for 85%+ over 10 answers to be nudged to ${LEVELS[idx + 1] ?? 'the top'}.`}
        </Txt>
        {nudge && <PillButton filled label={`Move up to ${nudge.next}`} onPress={() => s.setLevel(nudge.next)} style={{ marginTop: 10 }} />}
      </Card>
      <Card>
        <Txt style={st.h2}>Smart quiz focus</Txt>
        <Txt style={{ color: colors.muted, marginBottom: 6 }}>Words you've missed come back in your feed until they stick.</Txt>
        {weak.length ? weak.map((w) => <Txt key={w} style={{ fontFamily: font.bold, fontSize: 18 }}>• {w}</Txt>) : <Txt>Nothing yet. Nice!</Txt>}
      </Card>
    </ScrollView>
  );
}

const Stat = ({ label, value }: { label: string; value: string }) => (
  <View style={{ flex: 1 }}>
    <Txt style={{ fontFamily: font.black, fontSize: 26, color: colors.blue }}>{value}</Txt>
    <Txt style={{ color: colors.muted, fontSize: 13 }}>{label}</Txt>
  </View>
);

const st = StyleSheet.create({
  h1: { fontFamily: font.black, fontSize: 30, marginBottom: 12, marginTop: 4, paddingHorizontal: 4 },
  h2: { fontFamily: font.black, fontSize: 20, marginBottom: 6 },
  section: { fontFamily: font.black, fontSize: 13, letterSpacing: 1, textTransform: 'uppercase', color: colors.muted, marginTop: 10, marginBottom: 6, paddingHorizontal: 4 },
  track: { flexDirection: 'row', gap: 6, marginTop: 4 },
  step: { flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 999, backgroundColor: colors.blueSoft },
  stepOn: { backgroundColor: colors.blue },
  stepText: { fontFamily: font.black, color: colors.blue, fontSize: 15 },
  name: { fontFamily: font.black, fontSize: 24 },
  statRow: { flexDirection: 'row', marginTop: 12 },
  bar: { height: 10, borderRadius: 5, backgroundColor: colors.blueSoft, marginTop: 8, overflow: 'hidden' },
  barFill: { height: 10, backgroundColor: colors.blue },
});
