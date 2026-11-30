import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { colors, font } from '../theme';
import { LEVELS, Level, TOPICS, Topic, Variety } from '../types';
import { Option, PillButton, SceneView, Txt } from '../components/ui';
import { useStore } from '../state/store';

const LEVEL_HINT: Record<Level, string> = {
  A1: 'Total beginner', A2: 'Basics down', B1: 'Holding conversations', B2: 'Comfortable, polishing',
};

export function Preferences({ onDone, first }: { onDone: () => void; first?: boolean }) {
  return (
    <ScrollView contentContainerStyle={s.body}>
      <PreferencesForm onDone={onDone} first={first} />
    </ScrollView>
  );
}

/** The preference fields on their own, so Settings can embed them in its own scroll view. */
export function PreferencesForm({ onDone, first, embedded }: { onDone: () => void; first?: boolean; embedded?: boolean }) {
  const store = useStore();
  const [local, setLocal] = useState({ variety: store.variety, level: store.level, topics: store.topics });
  // Embedded (Settings): the store is the source of truth and every tap saves immediately.
  // Onboarding: edits stay local until "Show my feed".
  const { variety, level, topics } = embedded ? { variety: store.variety, level: store.level, topics: store.topics } : local;
  const change = (patch: Partial<{ variety: Variety; level: Level; topics: Topic[] }>) => {
    const next = { variety, level, topics, ...patch };
    if (!next.topics.length) return; // always keep at least one topic so the feed never runs dry
    if (embedded) store.savePreferences(next);
    else setLocal(next);
  };
  const setVariety = (v: Variety) => change({ variety: v });
  const setLevel = (l: Level) => change({ level: l });
  const toggle = (t: Topic) => change({ topics: topics.includes(t) ? topics.filter((y) => y !== t) : [...topics, t] });
  return (
    <View>
      {!embedded && <Txt style={s.h1}>{first ? 'Set up your feed' : 'Feed settings'}</Txt>}
      {first && <Txt style={{ color: colors.muted, marginTop: 4 }}>Pick your Spanish, your level and what you like. You can change all of this later in Settings.</Txt>}
      <Txt style={[s.h2, embedded && { marginTop: 4 }]}>Spanish variety</Txt>
      <View style={s.row}>
        <View style={{ flex: 1 }}><Option label="🇲🇽 Mexico" state={variety === 'mexico' ? 'selected' : 'idle'} onPress={() => setVariety('mexico')} /></View>
        <View style={{ flex: 1 }}><Option label="🇪🇸 Spain" state={variety === 'spain' ? 'selected' : 'idle'} onPress={() => setVariety('spain')} /></View>
      </View>
      <Txt style={s.h2}>Level</Txt>
      <View style={s.row}>
        {LEVELS.map((l) => (
          <View key={l} style={{ flex: 1 }}><Option label={l} state={level === l ? 'selected' : 'idle'} onPress={() => setLevel(l)} /></View>
        ))}
      </View>
      <Txt style={{ color: colors.muted, marginTop: 8 }}>{level}: {LEVEL_HINT[level]}{level === 'A1' ? ' · your feed starts with Spanish basics' : ''}</Txt>
      <Txt style={s.h2}>Topics</Txt>
      <View style={[s.row, { flexWrap: 'wrap' }]}>
        {TOPICS.map((t) => (
          <View key={t.id} style={{ minWidth: '45%', flexGrow: 1 }}>
            <Option label={`${t.emoji} ${t.label}`} state={topics.includes(t.id) ? 'selected' : 'idle'} onPress={() => toggle(t.id)} />
          </View>
        ))}
      </View>
      {!embedded && <View style={{ marginTop: 18 }}>
        <SceneView scene={{ bg: colors.yellow, chars: ['📻', '🎧'] }} height={110} />
      </View>}
      {embedded
        ? <Txt style={{ color: colors.muted, marginTop: 12 }}>Changes save automatically. Keep at least one topic selected.</Txt>
        : <PillButton filled label="Show my feed" onPress={() => { store.savePreferences({ variety, level, topics }, true); onDone(); }} style={{ marginTop: 16 }} />}
    </View>
  );
}

const s = StyleSheet.create({
  body: { padding: 20, paddingBottom: 40 },
  h1: { fontFamily: font.black, fontSize: 30 },
  h2: { fontFamily: font.black, fontSize: 22, marginTop: 18 },
  row: { flexDirection: 'row', gap: 10 },
});
