import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from '../theme';

export type IconName =
  | 'home' | 'user' | 'bookmark' | 'heart' | 'speaker' | 'play' | 'stop'
  | 'chevronDown' | 'chevronLeft' | 'settings' | 'check' | 'close' | 'arrowUpRight' | 'sparkle' | 'logo' | 'trophy';

/** One drawn icon set: 24px grid, 2px rounded stroke. `filled` fills the shape (liked, saved, active tab). */
const PATHS: Record<IconName, string> = {
  home: 'M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20c.6-3.6 3.6-5.5 7.5-5.5s6.9 1.9 7.5 5.5z',
  bookmark: 'M6.5 4.5A1.5 1.5 0 0 1 8 3h8a1.5 1.5 0 0 1 1.5 1.5V21L12 16.8 6.5 21z',
  heart: 'M12 20.2s-7.5-4.6-7.5-10.3A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 7.5 2.6c0 5.7-7.5 10.3-7.5 10.3z',
  speaker: 'M4 9.5h3.5L12 5.5v13l-4.5-4H4zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11',
  play: 'M8 5.5v13l11-6.5z',
  stop: 'M7 7h10v10H7z',
  chevronDown: 'm6 9.5 6 6 6-6',
  chevronLeft: 'm14.5 5.5-6.5 6.5 6.5 6.5',
  settings: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  close: 'm6.5 6.5 11 11M17.5 6.5l-11 11',
  arrowUpRight: 'M7 17 17 7M9 7h8v8',
  logo: 'M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-6.5L8 20v-3.5H5A1.5 1.5 0 0 1 3.5 15V7A1.5 1.5 0 0 1 5 5.5z',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4',
  sparkle: 'M12 3.5c.6 4.2 2.3 5.9 6.5 6.5-4.2.6-5.9 2.3-6.5 6.5-.6-4.2-2.3-5.9-6.5-6.5C9.7 9.4 11.4 7.7 12 3.5z',
};

const SOLID: IconName[] = ['play', 'stop'];

export function Icon({ name, size = 24, color = colors.ink, filled, stroke = 2 }: { name: IconName; size?: number; color?: string; filled?: boolean; stroke?: number }) {
  const solid = filled || SOLID.includes(name);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Path
        d={PATHS[name]}
        fill={solid ? color : 'none'}
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {name === 'settings' && (
        <>
          <Circle cx="15" cy="7" r="2.2" fill="#fff" stroke={color} strokeWidth={stroke} />
          <Circle cx="9" cy="17" r="2.2" fill="#fff" stroke={color} strokeWidth={stroke} />
        </>
      )}
    </Svg>
  );
}
