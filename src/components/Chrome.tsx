import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, font } from '../theme';
import { useStore } from '../state/store';
import Svg, { Circle, Rect } from 'react-native-svg';
import { Icon, IconName } from './Icon';

export type Tab = 'feed' | 'saved' | 'profile';

function Flag({ variety }: { variety: 'mexico' | 'spain' }) {
  return (
    <Svg width={22} height={15} viewBox="0 0 24 16" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {variety === 'mexico' ? (
        <>
          <Rect width={8} height={16} fill="#006847" />
          <Rect x={8} width={8} height={16} fill="#FFFFFF" />
          <Rect x={16} width={8} height={16} fill="#CE1126" />
          <Circle cx={12} cy={8} r={2.4} fill="#8C6D3F" />
        </>
      ) : (
        <>
          <Rect width={24} height={16} fill="#AA151B" />
          <Rect y={4} width={24} height={8} fill="#F1BF00" />
        </>
      )}
    </Svg>
  );
}

/** Blue bar with only the feed settings pill: Spanish variety (flag) and level. */
export function Header({ onOpenSettings }: { onOpenSettings: () => void }) {
  const { variety, level } = useStore();
  const place = variety === 'mexico' ? 'Mexico' : 'Spain';
  return (
    <View style={s.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Feed settings: ${place}, level ${level}`}
        onPress={onOpenSettings}
        style={({ pressed }) => [s.pill, pressed && { opacity: 0.85 }]}
      >
        <View style={s.flag}><Flag variety={variety} /></View>
        <View style={s.levelDot}><Text style={s.levelText}>{level}</Text></View>
      </Pressable>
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
            <View style={[s.indicator, active && { backgroundColor: colors.cobalt }]} />
            <Icon name={TABS[t].icon} size={25} color={active ? colors.cobalt : colors.muted} filled={active} />
            <Text style={[s.label, active && { color: colors.cobalt }]}>{TABS[t].label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  header: { backgroundColor: colors.cobalt, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#fff', borderRadius: 999, paddingVertical: 4, paddingLeft: 10, paddingRight: 4, minHeight: 32 },
  flag: { borderRadius: 3, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(0,0,0,0.18)' },
  levelDot: { backgroundColor: colors.sun, borderRadius: 999, paddingHorizontal: 9, paddingVertical: 3 },
  levelText: { color: '#2A1E00', fontFamily: font.bold, fontSize: 12 },
  bar: { flexDirection: 'row', backgroundColor: colors.paper, borderTopWidth: 1, borderTopColor: colors.line, paddingBottom: 4 },
  tab: { flex: 1, alignItems: 'center', gap: 2, minHeight: 58, justifyContent: 'center' },
  indicator: { position: 'absolute', top: 0, width: 28, height: 3, borderBottomLeftRadius: 3, borderBottomRightRadius: 3, backgroundColor: 'transparent' },
  label: { fontFamily: font.bold, fontSize: 12, color: colors.muted },
});
