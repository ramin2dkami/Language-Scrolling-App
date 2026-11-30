import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Pressable, StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import { colors, font, onField, radius } from '../theme';
import { speak, stopSpeaking } from '../lib/speech';
import { Scene, Variety } from '../types';
import { Icon, IconName } from './Icon';

export function Txt({ style, ...p }: React.ComponentProps<typeof Text>) {
  return <Text {...p} style={[{ fontFamily: font.regular, color: colors.ink, fontSize: 16, lineHeight: 23 }, style]} />;
}

export function PillButton({
  label, onPress, filled, disabled, style, textStyle, icon, iconFilled, tone,
}: {
  label: string; onPress: () => void; filled?: boolean; disabled?: boolean; icon?: IconName; iconFilled?: boolean;
  tone?: 'ink' | 'light'; style?: StyleProp<ViewStyle>; textStyle?: StyleProp<TextStyle>;
}) {
  const fg = StyleSheet.flatten(textStyle)?.color as string | undefined;
  const base = filled ? '#FFFFFF' : colors.ink;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        s.btn,
        filled && { backgroundColor: tone === 'ink' ? colors.ink : colors.cobalt, borderColor: tone === 'ink' ? colors.ink : colors.cobalt },
        tone === 'light' && { backgroundColor: '#fff', borderColor: '#fff' },
        pressed && { transform: [{ scale: 0.975 }], opacity: 0.92 },
        disabled && { opacity: 0.4 },
        style,
      ]}
    >
      {icon ? <View style={{ marginRight: 8 }}><Icon name={icon} size={18} filled={iconFilled} color={fg ?? (tone === 'light' ? colors.ink : base)} /></View> : null}
      <Text style={[s.btnText, { color: tone === 'light' ? colors.ink : base }, textStyle]}>{label}</Text>
    </Pressable>
  );
}

export type OptionState = 'idle' | 'selected' | 'correct' | 'wrong' | 'dim';

/** Answer choice. `letter` renders the A/B/C key; `center` is for settings tiles. */
export function Option({ label, onPress, state = 'idle', disabled, letter, center }: { label: string; onPress: () => void; state?: OptionState; disabled?: boolean; letter?: string; center?: boolean }) {
  const bg = state === 'correct' ? colors.greenSoft : state === 'wrong' ? colors.redSoft : state === 'selected' ? colors.cobaltSoft : '#fff';
  const border = state === 'correct' ? colors.green : state === 'wrong' ? colors.red : state === 'selected' ? colors.cobalt : colors.line;
  const mark: IconName | null = state === 'correct' ? 'check' : state === 'wrong' ? 'close' : null;
  const tint = state === 'correct' ? colors.green : state === 'wrong' ? colors.red : colors.cobalt;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: state === 'selected' || state === 'correct', disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [s.option, { backgroundColor: bg, borderColor: border, opacity: state === 'dim' ? 0.45 : 1 }, pressed && { transform: [{ scale: 0.985 }] }]}
    >
      {letter ? (
        <View style={[s.key, state === 'correct' && { backgroundColor: colors.green }, state === 'wrong' && { backgroundColor: colors.red }, state === 'selected' && { backgroundColor: colors.cobalt }]}>
          {mark ? <Icon name={mark} size={16} color="#fff" stroke={3} /> : <Text style={[s.keyText, state === 'selected' && { color: '#fff' }]}>{letter}</Text>}
        </View>
      ) : null}
      <Text style={[s.optionText, center && { textAlign: 'center' }, { color: state === 'correct' ? colors.green : state === 'wrong' ? colors.red : colors.ink }]}>{label}</Text>
      {!letter && (mark || state === 'selected') ? <View style={{ marginLeft: 8 }}><Icon name={mark ?? 'check'} size={18} color={tint} stroke={3} /></View> : null}
    </Pressable>
  );
}

/** Each post type owns a field colour; media inside a post reads it from here. */
export const ToneContext = createContext<string>(colors.cobalt);

/**
 * Illustration stage: a saturated field with the characters as rotated
 * stickers. Stands in for commissioned art; swap SceneView's body for images.
 */
export function SceneView({ scene, height = 200, children, bleed }: { scene: Scene; height?: number; children?: React.ReactNode; bleed?: boolean }) {
  const tone = useContext(ToneContext);
  const n = scene.chars.length;
  const size = n >= 4 ? 40 : n === 3 ? 50 : 64;
  const disc = size + 26;
  return (
    <View style={[s.scene, { backgroundColor: tone, height }, bleed && { borderRadius: 0, marginHorizontal: -14 }]}>
      <View style={s.ringBig} />
      <View style={s.dotSmall} />
      {scene.prop ? <Text style={s.prop}>{scene.prop}</Text> : null}
      <View style={s.chars}>
        {scene.chars.map((c, i) => (
          <View key={i} style={[s.sticker, { width: disc, height: disc, borderRadius: disc / 2, transform: [{ rotate: `${i % 2 ? 5 : -6}deg` }, { translateY: i % 2 ? -8 : 0 }] }]}>
            <Text style={{ fontSize: size, lineHeight: size * 1.18 }}>{c}</Text>
          </View>
        ))}
      </View>
      {scene.bubbles?.map((b, i) => (
        <View key={i} style={[s.bubble, i % 2 === 0 ? { top: 14, left: 14, borderBottomLeftRadius: 4 } : { top: 58, right: 14, borderBottomRightRadius: 4 }]}>
          <Text style={s.bubbleText}>{b}</Text>
        </View>
      ))}
      {children}
    </View>
  );
}

const BARS = [8, 16, 10, 22, 14, 26, 12, 18, 8, 20, 10, 14, 22, 12];

export function AudioBar({ text, variety, gender, left, right }: { text: string; variety: Variety; gender?: 'f' | 'm'; left?: React.ReactNode; right?: React.ReactNode }) {
  const [playing, setPlaying] = useState(false);
  const mounted = useRef(true);
  useEffect(() => () => { mounted.current = false; }, []);
  const toggle = () => {
    if (playing) {
      stopSpeaking();
      setPlaying(false);
    } else {
      setPlaying(true);
      speak(text, variety, () => mounted.current && setPlaying(false), gender);
    }
  };
  return (
    <View style={s.audioRow}>
      {left}
      <Pressable accessibilityRole="button" accessibilityLabel={playing ? 'Stop audio' : 'Play audio'} onPress={toggle} style={({ pressed }) => [s.play, pressed && { transform: [{ scale: 0.94 }] }]}>
        <Icon name={playing ? 'stop' : 'play'} size={playing ? 14 : 18} color="#fff" />
      </Pressable>
      <View style={s.wave}>
        {BARS.map((h, i) => (
          <View key={i} style={{ width: 4, height: playing ? h + (i % 3) * 3 : h * 0.8, borderRadius: 2, backgroundColor: playing ? colors.cobalt : colors.line }} />
        ))}
      </View>
      <View style={{ flex: 1 }} />
      {right}
    </View>
  );
}

export function BookmarkButton({ saved, onPress }: { saved: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={saved ? 'Remove saved phrase' : 'Save phrase'} onPress={onPress} hitSlop={12} style={s.iconBtn}>
      <Icon name="bookmark" size={26} color={saved ? colors.cobalt : colors.ink} filled={saved} />
    </Pressable>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[s.card, style]}>{children}</View>;
}

export function Back({ label }: { label: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', minHeight: 44, marginLeft: -4 }}>
      <Icon name="chevronLeft" size={22} color={colors.cobalt} stroke={2.5} />
      <Text style={{ fontFamily: font.bold, fontSize: 16, color: colors.cobalt }}>{label}</Text>
    </View>
  );
}

/** Pill chip used for levels, topics and weak words. */
export function Chip({ label, tone = colors.cobaltSoft, color = colors.ink }: { label: string; tone?: string; color?: string }) {
  return (
    <View style={{ backgroundColor: tone, borderRadius: radius.pill, paddingVertical: 6, paddingHorizontal: 14 }}>
      <Text style={{ fontFamily: font.bold, fontSize: 15, color }}>{label}</Text>
    </View>
  );
}

export { onField };

const s = StyleSheet.create({
  btn: { minHeight: 52, borderWidth: 2, borderColor: colors.ink, borderRadius: radius.tile, paddingVertical: 12, paddingHorizontal: 22, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', backgroundColor: '#fff' },
  btnText: { fontFamily: font.bold, fontSize: 17, lineHeight: 22 },
  option: { minHeight: 56, borderWidth: 2, borderRadius: radius.tile, paddingVertical: 10, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  optionText: { fontFamily: font.bold, fontSize: 18, lineHeight: 23, flexShrink: 1, flex: 1 },
  key: { width: 30, height: 30, borderRadius: 10, backgroundColor: colors.ground, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  keyText: { fontFamily: font.black, fontSize: 15, color: colors.muted },
  scene: { borderRadius: radius.tile, overflow: 'hidden', justifyContent: 'flex-end', alignItems: 'center' },
  ringBig: { position: 'absolute', width: 220, height: 220, borderRadius: 110, borderWidth: 26, borderColor: 'rgba(255,255,255,0.22)', right: -70, top: -80 },
  dotSmall: { position: 'absolute', width: 70, height: 70, borderRadius: 35, backgroundColor: 'rgba(21,17,46,0.12)', left: -18, bottom: -18 },
  prop: { position: 'absolute', fontSize: 40, bottom: 12, right: 18, transform: [{ rotate: '10deg' }] },
  chars: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, paddingBottom: 14 },
  sticker: { backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', shadowColor: colors.ink, shadowOpacity: 0.18, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
  bubble: { position: 'absolute', maxWidth: '60%', backgroundColor: '#fff', borderRadius: 18, paddingVertical: 8, paddingHorizontal: 13, shadowColor: colors.ink, shadowOpacity: 0.12, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  bubbleText: { fontFamily: font.bold, fontSize: 15, lineHeight: 19, color: colors.ink },
  audioRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 2 },
  play: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  wave: { flexDirection: 'row', alignItems: 'center', gap: 3, height: 30 },
  iconBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: colors.paper, borderRadius: radius.card, padding: 16, marginBottom: 14, borderWidth: 1.5, borderColor: colors.line },
});
