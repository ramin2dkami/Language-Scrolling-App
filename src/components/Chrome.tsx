import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, font } from '../theme';
import { useStore } from '../state/store';
import { Icon, IconName } from './Icon';

export type Tab = 'feed' | 'saved' | 'profile';

export function Header({ onOpenSettings, hidePill }: { onOpenSettings: () => void; hidePill?: boolean }) {
  const { variety, level } = useStore();
  return (
    <View style={s.header}>
      <Text style={s.title} accessibilityRole="header">Language Scroll</Text>
      {!hidePill && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Feed settings: ${variety === 'mexico' ? 'Mexico' : 'Spain'}, level ${level}`}
          onPress={onOpenSettings}
          style={({ pressed }) => [s.pill, pressed && { backgroundColor: 'rgba(255,255,255,0.28)' }]}
        >
          <Text style={s.pillText}>{variety === 'mexico' ? 'Mexico' : 'Spain'} · {level}</Text>
          <Icon name="chevronDown" size={16} color="#fff" stroke={2.5} />
        </Pressable>
      )}
    </View>
  );
}

const TABS: Record<Tab, { icon: IconName; label: string }> = {
  feed: { icon: 'home', label: 'Feed' },
  saved: { icon: 'bookmark', label: 'Saved' },
  profile: { icon: 'user', label: 'Profile' },
};

export function TabBar({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <View style={s.bar} accessibilityRole="tablist">
      {(Object.keys(TABS) as Tab[]).map((t) => {
        const active = tab === t;
        return (
          <Pressable key={t} accessibilityRole="tab" accessibilityLabel={TABS[t].label} accessibilityState={{ selected: active }} onPress={() => onChange(t)} style={s.tab}>
            <View style={[s.iconWrap, active && { backgroundColor: colors.blueSoft }]}>
              <Icon name={TABS[t].icon} size={24} color={active ? colors.blue : colors.muted} filled={active} />
            </View>
            <Text style={[s.label, active && { color: colors.blue, fontFamily: font.black }]}>{TABS[t].label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  header: { backgroundColor: colors.blue, paddingHorizontal: 16, paddingVertical: 10, minHeight: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontFamily: font.black, color: '#fff', fontSize: 24, letterSpacing: -0.3 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 4, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.75)', borderRadius: 999, paddingVertical: 6, paddingLeft: 12, paddingRight: 8 },
  pillText: { color: '#fff', fontFamily: font.bold, fontSize: 14 },
  bar: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 6, paddingBottom: 6 },
  tab: { flex: 1, alignItems: 'center', gap: 2, minHeight: 56, justifyContent: 'center' },
  iconWrap: { width: 56, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  label: { fontFamily: font.bold, fontSize: 12, color: colors.muted },
});
