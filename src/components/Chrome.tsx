import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, font } from '../theme';
import { useStore } from '../state/store';

export type Tab = 'feed' | 'saved' | 'profile' | 'settings';

export function Header({ onOpenSettings, hidePill }: { onOpenSettings: () => void; hidePill?: boolean }) {
  const { variety, level } = useStore();
  return (
    <View style={s.header}>
      <Text style={s.title}>Language Scroll</Text>
      {!hidePill && <Pressable accessibilityRole="button" accessibilityLabel="Open settings" onPress={onOpenSettings} style={s.pill}>
        <Text style={s.pillText}>{variety === 'mexico' ? 'Mexico' : 'Spain'} · {level} ⌄</Text>
      </Pressable>}
    </View>
  );
}

const ICON: Record<Tab, [string, string]> = { feed: ['⌂', 'Feed'], saved: ['🔖', 'Saved'], profile: ['👤', 'Profile'], settings: ['⚙️', 'Settings'] };

export function TabBar({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <View style={s.bar}>
      {(Object.keys(ICON) as Tab[]).map((t) => (
        <Pressable key={t} accessibilityRole="tab" accessibilityState={{ selected: tab === t }} onPress={() => onChange(t)} style={s.tab}>
          <Text style={[s.icon, { opacity: tab === t ? 1 : 0.55 }]}>{ICON[t][0]}</Text>
          <Text style={[s.label, tab === t && { color: colors.blue, fontFamily: font.black }]}>{ICON[t][1]}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  header: { backgroundColor: colors.blue, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontFamily: font.black, color: '#fff', fontSize: 26 },
  pill: { borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 999, paddingVertical: 6, paddingHorizontal: 12 },
  pillText: { color: '#fff', fontFamily: font.bold, fontSize: 14 },
  bar: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#ECEEF6', paddingBottom: 8, paddingTop: 6 },
  tab: { flex: 1, alignItems: 'center', gap: 2, paddingVertical: 4 },
  icon: { fontSize: 24, color: colors.blue },
  label: { fontFamily: font.bold, fontSize: 14, color: colors.text },
});
