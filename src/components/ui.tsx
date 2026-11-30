import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import { colors, font, radius } from '../theme';
import { speak, stopSpeaking } from '../lib/speech';
import { Scene, Variety } from '../types';

export function Txt({ style, ...p }: React.ComponentProps<typeof Text>) {
  return <Text {...p} style={[{ fontFamily: font.regular, color: colors.text, fontSize: 16 }, style]} />;
}

export function PillButton({
  label, onPress, filled, disabled, style, textStyle,
}: {
  label: string; onPress: () => void; filled?: boolean; disabled?: boolean;
  style?: StyleProp<ViewStyle>; textStyle?: StyleProp<TextStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        s.pill, filled && { backgroundColor: colors.blue }, pressed && { opacity: 0.8 }, disabled && { opacity: 0.4 }, style,
      ]}
    >
      <Text style={[s.pillText, filled && { color: '#fff' }, textStyle]}>{label}</Text>
    </Pressable>
  );
}

export type OptionState = 'idle' | 'selected' | 'correct' | 'wrong' | 'dim';

export function Option({ label, onPress, state = 'idle', disabled }: { label: string; onPress: () => void; state?: OptionState; disabled?: boolean }) {
  const bg =
    state === 'correct' ? colors.greenSoft : state === 'wrong' ? colors.redSoft : state === 'selected' ? colors.blueSoft : '#fff';
  const border = state === 'correct' ? colors.green : state === 'wrong' ? colors.red : colors.blue;
  const mark = state === 'correct' ? '✓' : state === 'wrong' ? '✗' : state === 'selected' ? '✓' : '';
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [s.option, { backgroundColor: bg, borderColor: border, opacity: state === 'dim' ? 0.5 : pressed ? 0.85 : 1 }]}
    >
      <Text style={[s.optionText, { color: state === 'correct' ? colors.green : state === 'wrong' ? colors.red : colors.blue }]}>{label}</Text>
      {mark ? <Text style={[s.mark, { color: border }]}>{mark}</Text> : null}
    </Pressable>
  );
}

export function SceneView({ scene, height = 190, children, bleed }: { scene: Scene; height?: number; children?: React.ReactNode; bleed?: boolean }) {
  const n = scene.chars.length;
  const size = n >= 4 ? 44 : n === 3 ? 56 : 78;
  return (
    <View style={[s.scene, { backgroundColor: scene.bg, height }, bleed && { borderRadius: 0, marginHorizontal: -14 }]}>
      <View style={s.sceneBlobA} />
      <View style={s.sceneBlobB} />
      {scene.prop ? <Text style={s.prop}>{scene.prop}</Text> : null}
      <View style={s.chars}>
        {scene.chars.map((c, i) => (
          <Text key={i} style={{ fontSize: size }}>{c}</Text>
        ))}
      </View>
      {scene.bubbles?.map((b, i) => (
        <View key={i} style={[s.bubble, i % 2 === 0 ? { top: 12, left: 12 } : { top: 52, right: 12 }]}>
          <Text style={s.bubbleText}>{b}</Text>
        </View>
      ))}
      {children}
    </View>
  );
}

const BARS = [8, 16, 10, 22, 14, 26, 12, 18, 8, 20, 10, 14];

export function AudioBar({ text, variety, left, right }: { text: string; variety: Variety; left?: React.ReactNode; right?: React.ReactNode }) {
  const [playing, setPlaying] = useState(false);
  const mounted = useRef(true);
  useEffect(() => () => { mounted.current = false; }, []);
  const toggle = () => {
    if (playing) {
      stopSpeaking();
      setPlaying(false);
    } else {
      setPlaying(true);
      speak(text, variety, () => mounted.current && setPlaying(false));
    }
  };
  return (
    <View style={s.audioRow}>
      {left}
      <Pressable accessibilityRole="button" accessibilityLabel={playing ? 'Stop audio' : 'Play audio'} onPress={toggle} style={s.play}>
        <Text style={{ color: colors.blue, fontSize: 18 }}>{playing ? '■' : '▶'}</Text>
      </Pressable>
      <View style={s.wave}>
        {BARS.map((h, i) => (
          <View key={i} style={{ width: 4, height: playing ? h + (i % 3) * 3 : h * 0.8, borderRadius: 2, backgroundColor: playing ? colors.blue : '#9DB4F5' }} />
        ))}
      </View>
      <View style={{ flex: 1 }} />
      {right}
    </View>
  );
}

export function BookmarkButton({ saved, onPress }: { saved: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={saved ? 'Remove saved phrase' : 'Save phrase'} onPress={onPress} hitSlop={10}>
      <Text style={{ fontSize: 24, opacity: saved ? 1 : 0.4 }}>🔖</Text>
    </Pressable>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[s.card, style]}>{children}</View>;
}

const s = StyleSheet.create({
  pill: { borderWidth: 2.5, borderColor: colors.blue, borderRadius: radius.pill, paddingVertical: 13, paddingHorizontal: 22, alignItems: 'center', backgroundColor: '#fff' },
  pillText: { fontFamily: font.bold, fontSize: 18, color: colors.blue },
  option: { borderWidth: 2.5, borderRadius: radius.pill, paddingVertical: 12, paddingHorizontal: 22, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  optionText: { fontFamily: font.bold, fontSize: 20, textAlign: 'center', flexShrink: 1 },
  mark: { fontFamily: font.black, fontSize: 18, marginLeft: 8 },
  scene: { borderRadius: radius.inner, overflow: 'hidden', justifyContent: 'flex-end', alignItems: 'center' },
  sceneBlobA: { position: 'absolute', width: 180, height: 180, borderRadius: 90, backgroundColor: 'rgba(255,255,255,0.22)', right: -40, top: -60 },
  sceneBlobB: { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(255,255,255,0.18)', left: -30, bottom: -30 },
  prop: { position: 'absolute', fontSize: 42, bottom: 10, alignSelf: 'center', opacity: 0.95 },
  chars: { flexDirection: 'row', alignItems: 'flex-end', gap: 14, paddingBottom: 10 },
  bubble: { position: 'absolute', maxWidth: '58%', backgroundColor: '#fff', borderRadius: 18, paddingVertical: 7, paddingHorizontal: 12, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  bubbleText: { fontFamily: font.bold, fontSize: 15, color: colors.text, textAlign: 'center' },
  audioRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 12 },
  play: { width: 46, height: 34, borderRadius: 17, backgroundColor: colors.blueSoft, alignItems: 'center', justifyContent: 'center' },
  wave: { flexDirection: 'row', alignItems: 'center', gap: 3, height: 30 },
  card: { backgroundColor: colors.card, borderRadius: radius.card, padding: 12, marginBottom: 16, shadowColor: '#1a2a6c', shadowOpacity: 0.07, shadowRadius: 12, shadowOffset: { width: 0, height: 4 } },
});
