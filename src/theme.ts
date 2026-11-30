/**
 * Language Scroll design tokens.
 * Colour is information: every post type owns one saturated "field", so a
 * learner can tell a lesson from a game from a conversation before reading.
 */
export const colors = {
  ink: '#15112E',
  muted: '#5A5675',
  paper: '#FFFFFF',
  ground: '#F2F0FA',
  line: '#E2DFEF',

  cobalt: '#2F4BFF',
  cobaltDeep: '#1F34C9',
  cobaltSoft: '#E7EBFF',

  tomato: '#FF6A4D',
  sun: '#FFC933',
  mint: '#2ED3A5',
  grape: '#7A4DFF',
  pink: '#FF9CC2',
  sky: '#59C7FF',

  green: '#0B8F63',
  greenSoft: '#D6F6E8',
  red: '#C8271B',
  redSoft: '#FFE2DE',
};

/** Text that sits on a field colour. */
export const onField = (c: string) => (c === colors.cobalt || c === colors.grape || c === colors.ink ? '#FFFFFF' : colors.ink);

export const font = {
  regular: 'BricolageGrotesque_500Medium',
  bold: 'BricolageGrotesque_700Bold',
  black: 'BricolageGrotesque_800ExtraBold',
};

export const radius = { card: 24, tile: 18, chip: 12, pill: 999 };
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
