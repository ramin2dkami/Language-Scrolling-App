import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { colors, font } from '../theme';
import { Card, PillButton, Txt } from '../components/ui';
import { useStore } from '../state/store';
import { averageScore, currentAttempts, levelUpNudge, weakConcepts } from '../state/progress';
import { vocabById } from '../content/vocab';
import { LEVELS } from '../types';
import { GUEST_FREE_ANSWERS } from '../state/types';

export function Profile({ onAuth, onSettings }: { onAuth: () => void; onSettings: () => void }) {
  const s = useStore();
  const mine = currentAttempts(s.attempts, s.levelChangedAt);
  const avg = averageScore(mine);
  const overall = averageScore(s.attempts);
  const nudge = levelUpNudge(s.attempts, s.level, s.levelChangedAt);
  const weak = weakConcepts(s.attempts).map((c) => vocabById(c)?.es ?? c.replace('phrase:', '')).slice(0, 6);
  return (
    <ScrollView style={{ backgroundColor: colors.page }} contentContainerStyle={{ padding: 14, paddingBottom: 28 }}>
      <Txt style={st.h1}>Profile</Txt>
      <Card>
        {s.user ? (
          <>
            <Txt style={st.name}>{s.user.name || 'Learner'}</Txt>
            <Txt style={{ color: colors.muted }}>{s.user.email}</Txt>
            <PillButton label="Sign out" onPress={s.signOut} style={{ marginTop: 12, alignSelf: 'flex-start', paddingVertical: 8 }} textStyle={{ fontSize: 16 }} />
          </>
        ) : (
          <>
            <Txt style={st.name}>Guest</Txt>
            <Txt style={{ color: colors.muted }}>{Math.min(s.guestAnswers, GUEST_FREE_ANSWERS)} of {GUEST_FREE_ANSWERS} free practice posts used.</Txt>
            <PillButton filled label="Create free account" onPress={onAuth} style={{ marginTop: 12 }} />
          </>
        )}
      </Card>
      <Card>
        <Txt style={st.h2}>Your Spanish</Txt>
        <Txt style={{ color: colors.muted }}>{s.variety === 'mexico' ? '🇲🇽 Mexico' : '🇪🇸 Spain'} · Level {s.level}</Txt>
        <View style={st.statRow}>
          <Stat label={`Avg score at ${s.level}`} value={avg === null ? '—' : `${avg}%`} />
          <Stat label="Overall" value={overall === null ? '—' : `${overall}%`} />
          <Stat label="Answers" value={String(s.attempts.length)} />
        </View>
        <View style={st.bar}><View style={[st.barFill, { width: `${avg ?? 0}%` }]} /></View>
        <Txt style={{ color: colors.muted, marginTop: 6 }}>
          {nudge ? `You're ready for ${nudge.next}!` : `Aim for 85%+ over 10 answers to be nudged to ${LEVELS[LEVELS.indexOf(s.level) + 1] ?? 'the top'}.`}
        </Txt>
        {nudge && <PillButton filled label={`Move up to ${nudge.next}`} onPress={() => s.setLevel(nudge.next)} style={{ marginTop: 10 }} />}
        <PillButton label="Settings" icon="settings" onPress={onSettings} style={{ marginTop: 10 }} textStyle={{ fontSize: 16 }} />
      </Card>
      <Card>
        <Txt style={st.h2}>Smart quiz focus</Txt>
        <Txt style={{ color: colors.muted, marginBottom: 6 }}>Words you've missed come back in your feed until they stick.</Txt>
        {weak.length ? <View style={st.chips}>{weak.map((w) => <View key={w} style={st.chip}><Txt style={{ fontFamily: font.bold, fontSize: 16, color: colors.blue }}>{w}</Txt></View>)}</View> : <Txt style={{ fontFamily: font.bold }}>Nothing yet. Keep scrolling.</Txt>}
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
  name: { fontFamily: font.black, fontSize: 24 },
  statRow: { flexDirection: 'row', marginTop: 12 },
  bar: { height: 10, borderRadius: 5, backgroundColor: colors.blueSoft, marginTop: 8, overflow: 'hidden' },
  barFill: { height: 10, borderRadius: 5, backgroundColor: colors.blue },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { backgroundColor: colors.blueSoft, borderRadius: 999, paddingVertical: 6, paddingHorizontal: 14 },
});
