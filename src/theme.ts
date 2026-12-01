/**
 * Language Scroll design tokens.
 * Colour is information: every post type owns one saturated "field", so a
 * learner can tell a lesson from a game from a conversation before reading.
 */
export const colors = {
  ink: '#0F1536',
  muted: '#5E6684',
  paper: '#FFFFFF',
  ground: '#F3F5FB',
  line: '#E3E7F3',

  cobalt: '#1F4BFF',
  cobaltDeep: '#1537C4',
  cobaltSoft: '#E8EDFF',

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

/**
 * Two roles. Headers use Bricolage Grotesque 700 (`black`); everything else is DM Sans,
 * regular for body (`regular`) and medium for labels and buttons (`bold`).
 */
export const font = {
  regular: 'DMSans_400Regular',
  bold: 'DMSans_500Medium',
  black: 'BricolageGrotesque_700Bold',
};

/** Card text is only ever 14 (header) or 12 (body, captions, labels). */
export const size = { head: 14, body: 12 };

export const radius = { card: 24, tile: 14, chip: 12, pill: 999 };
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
