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
  const [variety, setVariety] = useState<Variety>(store.variety);
  const [level, setLevel] = useState<Level>(store.level);
  const [topics, setTopics] = useState<Topic[]>(store.topics);
  const toggle = (t: Topic) => setTopics((x) => (x.includes(t) ? x.filter((y) => y !== t) : [...x, t]));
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
      <PillButton filled label={first ? "Show my feed" : "Save feed settings"} onPress={() => { store.savePreferences({ variety, level, topics: topics.length ? topics : ['everyday'] }); onDone(); }} style={{ marginTop: 16 }} />
    </View>
  );
}

const s = StyleSheet.create({
  body: { padding: 20, paddingBottom: 40 },
  h1: { fontFamily: font.black, fontSize: 30 },
  h2: { fontFamily: font.black, fontSize: 22, marginTop: 18 },
  row: { flexDirection: 'row', gap: 10 },
});
