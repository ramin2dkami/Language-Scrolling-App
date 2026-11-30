import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, font, radius } from '../theme';
import { Card, Chip, PillButton, Txt } from '../components/ui';
import { Icon } from '../components/Icon';
import { useStore } from '../state/store';
import { averageScore, currentAttempts, levelProgress, levelUpNudge, recentlyUnderstood, weakConcepts } from '../state/progress';
import { vocabById } from '../content/vocab';
import { LEVELS } from '../types';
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
  const idx = LEVELS.indexOf(s.level);
  const used = Math.min(s.guestAnswers, GUEST_FREE_ANSWERS);
  const initial = (s.user?.name || s.user?.email || 'G').trim().charAt(0).toUpperCase();
  return (
    <ScrollView style={{ backgroundColor: colors.ground }} contentContainerStyle={{ padding: 14, paddingBottom: 28 }}>
      <Txt style={st.h1} accessibilityRole="header">Profile</Txt>

      <Card>
        <View style={st.id}>
          <View style={st.avatar}><Text style={st.avatarText}>{initial}</Text></View>
          <View style={{ flex: 1 }}>
            <Txt style={st.name}>{s.user ? s.user.name || 'Learner' : 'Guest'}</Txt>
            <Txt style={{ color: colors.muted }} numberOfLines={1}>{s.user ? s.user.email : 'Browsing without an account'}</Txt>
          </View>
        </View>
        {s.user ? (
          <PillButton label="Sign out" onPress={s.signOut} style={{ marginTop: 14, alignSelf: 'flex-start', minHeight: 44, paddingVertical: 8 }} textStyle={{ fontSize: 16 }} />
        ) : (
          <>
            <View style={st.dots}>
              {Array.from({ length: GUEST_FREE_ANSWERS }).map((_, i) => (
                <View key={i} style={[st.dot, i < used && { backgroundColor: colors.cobalt, borderColor: colors.cobalt }]} />
              ))}
              <Txt style={{ color: colors.muted, marginLeft: 6, fontSize: 15 }}>{used} of {GUEST_FREE_ANSWERS} free practice posts used</Txt>
            </View>
            <PillButton filled label="Create free account" onPress={onAuth} style={{ marginTop: 14 }} />
          </>
        )}
      </Card>

      <Card>
        <Txt style={st.h2}>Your level</Txt>
        <View style={st.track}>
          {LEVELS.map((l, i) => {
            const done = i < idx, now = i === idx;
            return (
              <React.Fragment key={l}>
                {i > 0 && <View style={[st.link, i <= idx && { backgroundColor: colors.cobalt }]} />}
                <View style={[st.step, done && { backgroundColor: colors.cobalt, borderColor: colors.cobalt }, now && { backgroundColor: colors.ink, borderColor: colors.ink }]}>
                  {done ? <Icon name="check" size={18} color="#fff" stroke={3} /> : <Text style={[st.stepText, now && { color: '#fff' }]}>{l}</Text>}
                </View>
              </React.Fragment>
            );
          })}
        </View>
        <Txt style={{ color: colors.muted, marginTop: 12 }}>
          {s.variety === 'mexico' ? '🇲🇽 Mexican' : '🇪🇸 Castilian'} Spanish at {s.level}.{' '}
          {nudge ? `You're ready for ${nudge.next}!` : `Score 85%+ over 10 answers to be nudged to ${LEVELS[idx + 1] ?? 'the top'}.`}
        </Txt>
        <View style={st.statRow}>
          <Stat label={`Avg at ${s.level}`} value={avg === null ? '–' : `${avg}%`} />
          <Stat label="Overall" value={overall === null ? '–' : `${overall}%`} />
          <Stat label="Answers" value={String(s.attempts.length)} />
        </View>
        {wins.length > 0 && (
          <View style={{ marginTop: 14 }}>
            <Txt style={st.h3}>Recently understood</Txt>
            {wins.map((w) => (
              <Txt key={w.id}><Txt style={{ fontFamily: font.bold }}>{w.es}</Txt> · {w.en}</Txt>
            ))}
          </View>
        )}
        {prog.next && (
          <View style={{ marginTop: 14 }}>
            <Txt style={st.h3}>{nudge ? `Ready for ${nudge.next}` : `Progress toward ${prog.next}`}</Txt>
            <Txt style={{ color: colors.muted, marginBottom: 6 }}>{prog.explanation}</Txt>
            <Meter label="Answers" text={`${Math.min(prog.answers, prog.minAnswers)} / ${prog.minAnswers}`} pct={(prog.answers / prog.minAnswers) * 100} />
            <Meter label="Score" text={`${prog.score ?? 0}% / ${prog.minScore}%`} pct={((prog.score ?? 0) / prog.minScore) * 100} />
          </View>
        )}
        {nudge && <PillButton filled label={`Move up to ${nudge.next}`} onPress={() => s.setLevel(nudge.next)} style={{ marginTop: 14 }} />}
        <PillButton label="Settings" icon="settings" onPress={onSettings} style={{ marginTop: 10 }} textStyle={{ fontSize: 16 }} />
      </Card>

      <Card>
        <Txt style={st.h2}>Smart quiz focus</Txt>
        <Txt style={{ color: colors.muted, marginBottom: 10 }}>Words you've missed come back in your feed until they stick.</Txt>
        {weak.length ? (
          <View style={st.chips}>{weak.map((w) => <Chip key={w} label={w} tone={colors.cobaltSoft} color={colors.cobaltDeep} />)}</View>
        ) : (
          <Txt style={{ fontFamily: font.bold }}>Nothing yet. Keep scrolling.</Txt>
        )}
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
    <Txt style={{ fontFamily: font.black, fontSize: 28, lineHeight: 32, letterSpacing: -0.5 }}>{value}</Txt>
    <Txt style={{ color: colors.muted, fontSize: 13, lineHeight: 17 }}>{label}</Txt>
  </View>
);

const st = StyleSheet.create({
  h1: { fontFamily: font.black, fontSize: 34, lineHeight: 38, letterSpacing: -0.8, marginBottom: 14, marginTop: 4, paddingHorizontal: 2 },
  h2: { fontFamily: font.black, fontSize: 21, lineHeight: 26, marginBottom: 12, letterSpacing: -0.2 },
  name: { fontFamily: font.black, fontSize: 22, lineHeight: 27 },
  id: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: { width: 54, height: 54, borderRadius: 27, backgroundColor: colors.sun, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: font.black, fontSize: 24, color: colors.ink },
  dots: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 14 },
  dot: { width: 14, height: 14, borderRadius: 7, borderWidth: 2, borderColor: colors.line },
  track: { flexDirection: 'row', alignItems: 'center' },
  step: { width: 46, height: 46, borderRadius: 23, borderWidth: 2, borderColor: colors.line, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  stepText: { fontFamily: font.black, fontSize: 15, color: colors.muted },
  link: { flex: 1, height: 4, borderRadius: 2, backgroundColor: colors.line },
  statRow: { flexDirection: 'row', marginTop: 18, paddingTop: 14, borderTopWidth: 1, borderTopColor: colors.line },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  h3: { fontFamily: font.black, fontSize: 16, marginBottom: 4 },
  bar: { height: 10, borderRadius: 5, backgroundColor: colors.cobaltSoft, marginTop: 8, overflow: 'hidden' },
  barFill: { height: 10, backgroundColor: colors.cobalt },
});
