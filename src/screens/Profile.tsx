import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { colors, font } from '../theme';
import { Card, PillButton, Txt } from '../components/ui';
import { useStore } from '../state/store';
import { averageScore, currentAttempts, levelProgress, levelUpNudge, recentlyUnderstood, weakConcepts } from '../state/progress';
import { vocabById } from '../content/vocab';
import { GUEST_FREE_ANSWERS } from '../state/types';

export function Profile({ onAuth, onSettings }: { onAuth: () => void; onSettings: () => void }) {
  const s = useStore();
  const mine = currentAttempts(s.attempts, s.levelChangedAt);
  const avg = averageScore(mine);
  const overall = averageScore(s.attempts);
  const nudge = levelUpNudge(s.attempts, s.level, s.levelChangedAt);
  const prog = levelProgress(s.attempts, s.level, s.levelChangedAt);
  const wins = recentlyUnderstood(s.attempts, 3);
  const weak = weakConcepts(s.attempts).map((c) => vocabById(c)?.es ?? c.replace('phrase:', '')).slice(0, 6);
  return (
    <ScrollView contentContainerStyle={{ padding: 14 }}>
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
        <Txt>{s.variety === 'mexico' ? '🇲🇽 Mexico' : '🇪🇸 Spain'} · Level {s.level}</Txt>
        <View style={st.statRow}>
          <Stat label={`Avg score at ${s.level}`} value={avg === null ? '—' : `${avg}%`} />
          <Stat label="Overall" value={overall === null ? '—' : `${overall}%`} />
          <Stat label="Answers" value={String(s.attempts.length)} />
        </View>
        <View style={st.bar}><View style={[st.barFill, { width: `${avg ?? 0}%` }]} /></View>
        {wins.length > 0 && (
          <View style={{ marginTop: 12 }}>
            <Txt style={st.h3}>Recently understood</Txt>
            {wins.map((w) => (
              <Txt key={w.id}><Txt style={{ fontFamily: font.bold }}>{w.es}</Txt> · {w.en}</Txt>
            ))}
          </View>
        )}
        {prog.next && (
          <View style={{ marginTop: 12 }}>
            <Txt style={st.h3}>{nudge ? `🚀 Ready for ${nudge.next}` : `Progress toward ${prog.next}`}</Txt>
            <Txt style={{ color: colors.muted, marginBottom: 6 }}>{prog.explanation}</Txt>
            <Meter label="Answers" text={`${Math.min(prog.answers, prog.minAnswers)} / ${prog.minAnswers}`} pct={(prog.answers / prog.minAnswers) * 100} />
            <Meter label="Score" text={`${prog.score ?? 0}% / ${prog.minScore}%`} pct={((prog.score ?? 0) / prog.minScore) * 100} />
          </View>
        )}
        {nudge && <PillButton filled label={`Move up to ${nudge.next}`} onPress={() => s.setLevel(nudge.next)} style={{ marginTop: 10 }} />}
        <PillButton label="⚙ Settings" onPress={onSettings} style={{ marginTop: 10 }} textStyle={{ fontSize: 16 }} />
      </Card>
      <Card>
        <Txt style={st.h2}>Smart quiz focus</Txt>
        <Txt style={{ color: colors.muted, marginBottom: 6 }}>Words you've missed come back in your feed until they stick.</Txt>
        {weak.length ? weak.map((w) => <Txt key={w} style={{ fontFamily: font.bold, fontSize: 18 }}>• {w}</Txt>) : <Txt>Nothing yet. Nice!</Txt>}
      </Card>
    </ScrollView>
  );
}

const Meter = ({ label, text, pct }: { label: string; text: string; pct: number }) => (
  <View style={{ marginTop: 6 }}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <Txt style={{ fontSize: 13, color: colors.muted }}>{label}</Txt>
      <Txt style={{ fontSize: 13, fontFamily: font.bold }}>{text}</Txt>
    </View>
    <View style={st.bar}><View style={[st.barFill, { width: `${Math.max(0, Math.min(100, pct))}%` }]} /></View>
  </View>
);

const Stat = ({ label, value }: { label: string; value: string }) => (
  <View style={{ flex: 1 }}>
    <Txt style={{ fontFamily: font.black, fontSize: 26, color: colors.blue }}>{value}</Txt>
    <Txt style={{ color: colors.muted, fontSize: 13 }}>{label}</Txt>
  </View>
);

const st = StyleSheet.create({
  h1: { fontFamily: font.black, fontSize: 30, marginBottom: 12, marginTop: 4, paddingHorizontal: 4 },
  h2: { fontFamily: font.black, fontSize: 20, marginBottom: 6 },
  h3: { fontFamily: font.black, fontSize: 16, marginBottom: 4 },
  name: { fontFamily: font.black, fontSize: 24 },
  statRow: { flexDirection: 'row', marginTop: 12 },
  bar: { height: 10, borderRadius: 5, backgroundColor: colors.blueSoft, marginTop: 8, overflow: 'hidden' },
  barFill: { height: 10, backgroundColor: colors.blue },
});
