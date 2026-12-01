import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, font } from '../theme';
import { LEVELS, Level, TOPICS, Topic, Variety } from '../types';
import { Option, PillButton, Txt } from '../components/ui';
import { useStore } from '../state/store';

const LEVEL_HINT: Record<Level, string> = {
  A1: 'Total beginner', A2: 'Basics down', B1: 'Holding conversations', B2: 'Comfortable, polishing',
};

export function Preferences({ onDone, first }: { onDone: () => void; first?: boolean }) {
  return (
    <ScrollView contentContainerStyle={s.body} style={{ backgroundColor: colors.paper }}>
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
      {!embedded && <Txt style={s.h1} accessibilityRole="header">{first ? 'Set up your feed' : 'Feed settings'}</Txt>}
      {first && <Txt style={{ color: colors.muted, marginTop: 4 }}>Pick your Spanish, your level and what you like. You can change all of this later in Settings.</Txt>}

      <Txt style={[s.h2, embedded && { marginTop: 4 }]}>Which Spanish?</Txt>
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

      {embedded
        ? <Txt style={s.note}>Changes save automatically. Keep at least one topic selected.</Txt>
        : <PillButton filled label="Show my feed" onPress={() => { store.savePreferences({ variety, level, topics }, true); onDone(); }} style={{ marginTop: 28 }} />}
    </View>
  );
}

const s = StyleSheet.create({
  body: { padding: 20, paddingBottom: 40 },
  h1: { fontFamily: font.black, fontSize: 34, lineHeight: 38, letterSpacing: -0.8 },
  h2: { fontFamily: font.black, fontSize: 22, lineHeight: 27, marginTop: 28, marginBottom: -2, letterSpacing: -0.3 },
  row: { flexDirection: 'row', gap: 10 },
  note: { color: colors.muted, marginTop: 10, fontSize: 15 },
});
