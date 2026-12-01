import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, font } from '../theme';
import { useStore } from '../state/store';
import { Icon, IconName } from './Icon';

export type Tab = 'feed' | 'saved' | 'profile' | 'settings';

export function Header({ onOpenSettings, hidePill }: { onOpenSettings: () => void; hidePill?: boolean }) {
  const { variety, level } = useStore();
  const place = variety === 'mexico' ? 'Mexico' : 'Spain';
  return (
    <View style={s.header}>
      <View style={s.brand}>
        <View style={s.mark}><Icon name="logo" size={20} color="#fff" filled stroke={1.5} /></View>
        <Text style={s.title} accessibilityRole="header">Language Scroll</Text>
      </View>
      {!hidePill && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Feed settings: ${place}, level ${level}`}
          onPress={onOpenSettings}
          style={({ pressed }) => [s.pill, pressed && { backgroundColor: colors.ground }]}
        >
          <Text style={s.pillText}>{place}</Text>
          <View style={s.levelDot}><Text style={s.levelText}>{level}</Text></View>
        </Pressable>
      )}
    </View>
  );
}

const TABS: Record<Tab, { icon: IconName; label: string }> = {
  feed: { icon: 'home', label: 'Feed' },
  saved: { icon: 'bookmark', label: 'Saved' },
  profile: { icon: 'user', label: 'Profile' },
  settings: { icon: 'settings', label: 'Settings' },
};

export function TabBar({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <View style={s.bar} accessibilityRole="tablist">
      {(Object.keys(TABS) as Tab[]).map((t) => {
        const active = tab === t;
        return (
          <Pressable key={t} accessibilityRole="tab" accessibilityLabel={TABS[t].label} accessibilityState={{ selected: active }} onPress={() => onChange(t)} style={s.tab}>
            <View style={[s.indicator, active && { backgroundColor: colors.cobalt }]} />
            <Icon name={TABS[t].icon} size={25} color={active ? colors.cobalt : colors.muted} filled={active} />
            <Text style={[s.label, active && { color: colors.cobalt, fontFamily: font.black }]}>{TABS[t].label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  header: { backgroundColor: colors.paper, paddingHorizontal: 16, paddingVertical: 8, minHeight: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: colors.line },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  mark: { width: 32, height: 32, borderRadius: 10, backgroundColor: colors.cobalt, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-6deg' }] },
  title: { fontFamily: font.black, color: colors.ink, fontSize: 22, letterSpacing: -0.4 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 2, borderColor: colors.ink, borderRadius: 999, paddingVertical: 3, paddingLeft: 12, paddingRight: 4, minHeight: 36 },
  pillText: { color: colors.ink, fontFamily: font.bold, fontSize: 14 },
  levelDot: { backgroundColor: colors.ink, borderRadius: 999, paddingHorizontal: 9, paddingVertical: 3 },
  levelText: { color: '#fff', fontFamily: font.black, fontSize: 13 },
  bar: { flexDirection: 'row', backgroundColor: colors.paper, borderTopWidth: 1, borderTopColor: colors.line, paddingBottom: 4 },
  tab: { flex: 1, alignItems: 'center', gap: 2, minHeight: 58, justifyContent: 'center' },
  indicator: { position: 'absolute', top: 0, width: 28, height: 3, borderBottomLeftRadius: 3, borderBottomRightRadius: 3, backgroundColor: 'transparent' },
  label: { fontFamily: font.bold, fontSize: 12, color: colors.muted },
});
