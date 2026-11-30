import React from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { colors, font } from '../theme';
import { Card, PillButton, Txt } from '../components/ui';
import { Icon } from '../components/Icon';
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
      style={{ backgroundColor: colors.ground }}
      contentContainerStyle={{ padding: 14, paddingBottom: 28 }}
      ListHeaderComponent={
        <View style={{ marginBottom: 14, marginTop: 4, paddingHorizontal: 2 }}>
          <Txt style={s.h1} accessibilityRole="header">Saved phrases</Txt>
          {saved.length > 0 && <Txt style={{ color: colors.muted }}>{saved.length} to practice. Tap Practice to be quizzed on one.</Txt>}
        </View>
      }
      ListEmptyComponent={
        <View style={s.empty}>
          <View style={s.emptyIcon}><Icon name="bookmark" size={34} color="#fff" /></View>
          <Txt style={{ fontFamily: font.black, fontSize: 22, lineHeight: 27, marginTop: 16 }}>No saved phrases yet</Txt>
          <Txt style={{ textAlign: 'center', color: colors.muted, marginTop: 6 }}>Tap the bookmark on any post and the phrase shows up here for practice.</Txt>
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
            <Pressable onPress={() => toggleSavePhrase(item)} accessibilityRole="button" accessibilityLabel={`Remove ${item.es}`} hitSlop={10} style={s.rm}>
              <Icon name="bookmark" size={26} color={colors.cobalt} filled />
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
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
            <PillButton label="Listen" icon="speaker" onPress={() => speak(item.es.replace('…', ''), variety)} style={{ minHeight: 44, paddingVertical: 8 }} textStyle={{ fontSize: 16 }} />
            <PillButton filled label="Practice" onPress={() => onPractice(item)} style={{ minHeight: 44, paddingVertical: 8 }} textStyle={{ fontSize: 16 }} />
          </View>
        </Card>
        );
      }}
    />
  );
}

const s = StyleSheet.create({
  h1: { fontFamily: font.black, fontSize: 34, lineHeight: 38, letterSpacing: -0.8 },
  es: { fontFamily: font.black, fontSize: 24, lineHeight: 28, letterSpacing: -0.3 },
  rm: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginRight: -8, marginTop: -8 },
  empty: { alignItems: 'center', padding: 30, paddingTop: 50 },
  emptyIcon: { width: 76, height: 76, borderRadius: 24, backgroundColor: colors.cobalt, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-6deg' }] },
  journey: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6, marginTop: 8 },
  jText: { fontSize: 13, color: colors.muted },
  badge: { fontSize: 12, fontFamily: font.black, color: colors.green, backgroundColor: colors.greenSoft, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, overflow: 'hidden' },
});
