import React from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { colors, font } from '../theme';
import { Card, PillButton, Txt } from '../components/ui';
import { useStore } from '../state/store';
import { speak } from '../lib/speech';
import { SavedPhrase } from '../state/types';
import { formatJourneyDate, phraseJourney } from '../state/journey';

export function Saved({ onPractice }: { onPractice: (p: SavedPhrase) => void }) {
  const { saved, attempts, toggleSavePhrase, variety } = useStore();
  return (
    <FlatList
      data={saved}
      keyExtractor={(p) => p.id}
      contentContainerStyle={{ padding: 14 }}
      ListHeaderComponent={<Txt style={s.h1}>Saved phrases</Txt>}
      ListEmptyComponent={
        <View style={{ alignItems: 'center', padding: 30 }}>
          <Txt style={{ fontSize: 54 }}>🔖</Txt>
          <Txt style={{ textAlign: 'center', color: colors.muted, marginTop: 8 }}>Nothing saved yet. Tap “Save phrase” on any post and it shows up here for practice.</Txt>
        </View>
      }
      renderItem={({ item }) => {
        const j = phraseJourney(item, attempts);
        return (
        <Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <Txt style={s.es}>{item.es}</Txt>
              <Txt style={{ color: colors.muted }}>{item.en}</Txt>
            </View>
            <Pressable onPress={() => toggleSavePhrase(item)} accessibilityLabel="Remove" hitSlop={10}>
              <Txt style={{ fontSize: 22 }}>🔖</Txt>
            </Pressable>
          </View>
          <View style={s.journey}>
            <Txt style={s.jText}>Saved {formatJourneyDate(j.savedAt)}</Txt>
            <Txt style={s.jText}>· Tested {j.tested}×</Txt>
            {j.latest && (
              <Txt style={[s.jText, { color: j.latest === 'correct' ? colors.green : colors.red }]}>
                · {j.latest === 'correct' ? '✓ got it' : '✗ missed'}
              </Txt>
            )}
            {j.mastered && <Txt style={s.badge}>★ Mastered</Txt>}
          </View>
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
            <PillButton label="▶ Listen" onPress={() => speak(item.es.replace('…', ''), variety)} style={{ borderColor: colors.line, paddingVertical: 8 }} textStyle={{ fontSize: 16 }} />
            <PillButton label="Practice phrase" onPress={() => onPractice(item)} style={{ backgroundColor: colors.blueSoft, paddingVertical: 8 }} textStyle={{ fontSize: 16 }} />
          </View>
        </Card>
        );
      }}
    />
  );
}

const s = StyleSheet.create({
  h1: { fontFamily: font.black, fontSize: 30, marginBottom: 12, marginTop: 4, paddingHorizontal: 4 },
  es: { fontFamily: font.black, fontSize: 22 },
  journey: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6, marginTop: 8 },
  jText: { fontSize: 13, color: colors.muted },
  badge: { fontSize: 12, fontFamily: font.black, color: colors.green, backgroundColor: colors.greenSoft, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, overflow: 'hidden' },
});
