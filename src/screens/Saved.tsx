import React from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { colors, font } from '../theme';
import { Card, PillButton, Txt } from '../components/ui';
import { useStore } from '../state/store';
import { speak } from '../lib/speech';
import { SavedPhrase } from '../state/types';

export function Saved({ onPractice }: { onPractice: (p: SavedPhrase) => void }) {
  const { saved, toggleSavePhrase, variety } = useStore();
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
      renderItem={({ item }) => (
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
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
            <PillButton label="▶ Listen" onPress={() => speak(item.es.replace('…', ''), variety)} style={{ borderColor: colors.line, paddingVertical: 8 }} textStyle={{ fontSize: 16 }} />
            <PillButton label="Practice phrase" onPress={() => onPractice(item)} style={{ backgroundColor: colors.blueSoft, paddingVertical: 8 }} textStyle={{ fontSize: 16 }} />
          </View>
        </Card>
      )}
    />
  );
}

const s = StyleSheet.create({
  h1: { fontFamily: font.black, fontSize: 30, marginBottom: 12, marginTop: 4, paddingHorizontal: 4 },
  es: { fontFamily: font.black, fontSize: 22 },
});
