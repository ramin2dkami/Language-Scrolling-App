import React from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { colors, font } from '../theme';
import { Card, PillButton, Txt } from '../components/ui';
import { useStore } from '../state/store';
import { speak } from '../lib/speech';
import { SavedPhrase } from '../state/types';
import { Icon } from '../components/Icon';

export function Saved({ onPractice }: { onPractice: (p: SavedPhrase) => void }) {
  const { saved, toggleSavePhrase, variety } = useStore();
  return (
    <FlatList
      data={saved}
      keyExtractor={(p) => p.id}
      style={{ backgroundColor: colors.page }} contentContainerStyle={{ padding: 14 }}
      ListHeaderComponent={<Txt style={s.h1}>Saved phrases</Txt>}
      ListEmptyComponent={
        <View style={{ alignItems: 'center', padding: 30 }}>
          <View style={s.emptyIcon}><Icon name="bookmark" size={34} color={colors.blue} /></View>
          <Txt style={{ fontFamily: font.black, fontSize: 20, marginTop: 14 }}>No saved phrases yet</Txt>
          <Txt style={{ textAlign: 'center', color: colors.muted, marginTop: 6, lineHeight: 23 }}>Tap the bookmark on any post and the phrase shows up here for practice.</Txt>
        </View>
      }
      renderItem={({ item }) => (
        <Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <Txt style={s.es}>{item.es}</Txt>
              <Txt style={{ color: colors.muted }}>{item.en}</Txt>
            </View>
            <Pressable onPress={() => toggleSavePhrase(item)} accessibilityRole="button" accessibilityLabel={`Remove ${item.es}`} hitSlop={10}>
              <Icon name="bookmark" size={26} color={colors.blue} filled />
            </Pressable>
          </View>
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
            <PillButton label="Listen" icon="speaker" onPress={() => speak(item.es.replace('…', ''), variety)} style={{ borderColor: colors.line, paddingVertical: 8 }} textStyle={{ fontSize: 16 }} />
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
  emptyIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.blueSoft, alignItems: 'center', justifyContent: 'center' },
});
