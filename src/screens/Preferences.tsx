import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, font } from '../theme';
import { LEVELS, Level, TOPICS, Topic, Variety } from '../types';
import { Option, PillButton, Txt } from '../components/ui';
import { useStore } from '../state/store';

const LEVEL_HINT: Record<Level, string> = {
  A1: 'Total beginner', A2: 'Basics down', B1: 'Holding conversations', B2: 'Comfortable, polishing',
};

export function Preferences({ onDone, first }: { onDone: () => void; first?: boolean; onBack?: () => void }) {
  const store = useStore();
  const [variety, setVariety] = useState<Variety>(store.variety);
  const [level, setLevel] = useState<Level>(store.level);
  const [topics, setTopics] = useState<Topic[]>(store.topics);
  const toggle = (t: Topic) => setTopics((x) => (x.includes(t) ? x.filter((y) => y !== t) : [...x, t]));
  return (
    <ScrollView contentContainerStyle={s.body} style={{ backgroundColor: colors.paper }}>
      <Txt style={s.h1} accessibilityRole="header">{first ? 'Set up your feed' : 'Feed settings'}</Txt>
      {first && <Txt style={{ color: colors.muted, marginTop: 4 }}>Pick your Spanish, your level and what you like. You can change all of this later in Settings.</Txt>}

      <Txt style={s.h2}>Which Spanish?</Txt>
      <View style={s.row}>
        {([['mexico', '🇲🇽', 'Mexico'], ['spain', '🇪🇸', 'Spain']] as const).map(([id, flag, label]) => {
          const on = variety === id;
          return (
            <View key={id} style={{ flex: 1 }}>
              <Option center label={`${flag}  ${label}`} state={on ? 'selected' : 'idle'} onPress={() => setVariety(id)} />
            </View>
          );
        })}
      </View>

      <Txt style={s.h2}>Your level</Txt>
      <View style={[s.row, { flexWrap: 'wrap' }]}>
        {LEVELS.map((l) => {
          const on = level === l;
          return (
            <View key={l} style={{ width: '48%', flexGrow: 1 }}>
              <Option
                center
                label={`${l}  ·  ${LEVEL_HINT[l]}`}
                state={on ? 'selected' : 'idle'}
                onPress={() => setLevel(l)}
              />
            </View>
          );
        })}
      </View>
      {level === 'A1' && <Txt style={s.note}>Your feed starts with Spanish basics.</Txt>}

      <Txt style={s.h2}>What do you like?</Txt>
      <View style={[s.row, { flexWrap: 'wrap' }]}>
        {TOPICS.map((t) => (
          <View key={t.id} style={{ minWidth: '45%', flexGrow: 1 }}>
            <Option center label={`${t.emoji}  ${t.label}`} state={topics.includes(t.id) ? 'selected' : 'idle'} onPress={() => toggle(t.id)} />
          </View>
        ))}
      </View>

      <PillButton filled label={first ? 'Show my feed' : 'Save changes'} onPress={() => { store.savePreferences({ variety, level, topics: topics.length ? topics : ['everyday'] }); onDone(); }} style={{ marginTop: 28 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  body: { padding: 20, paddingBottom: 40 },
  h1: { fontFamily: font.black, fontSize: 34, lineHeight: 38, letterSpacing: -0.8 },
  h2: { fontFamily: font.black, fontSize: 22, lineHeight: 27, marginTop: 28, marginBottom: -2, letterSpacing: -0.3 },
  row: { flexDirection: 'row', gap: 10 },
  note: { color: colors.muted, marginTop: 10, fontSize: 15 },
});
