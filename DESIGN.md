---
name: Language Scroll
description: A Spanish-learning feed where every kind of practice has its own colour.
colors:
  ink: "#15112E"
  muted: "#5A5675"
  paper: "#FFFFFF"
  ground: "#F2F0FA"
  line: "#E2DFEF"
  cobalt: "#2F4BFF"
  cobalt-soft: "#E7EBFF"
  tomato: "#FF6A4D"
  sun: "#FFC933"
  mint: "#2ED3A5"
  grape: "#7A4DFF"
  pink: "#FF9CC2"
  sky: "#59C7FF"
  green: "#0B8F63"
  green-soft: "#D6F6E8"
  red: "#C8271B"
  red-soft: "#FFE2DE"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.45
rounded:
  chip: "12px"
  tile: "18px"
  card: "24px"
  pill: "999px"
---

## Overview
Instagram's feed structure (stories row, post header, full-bleed media, action row) with a learner's eye: colour is information. Each post type owns one saturated field, so a lesson, a game and a conversation are told apart before a word is read. White pages, ink type, one brand cobalt.

## Colors
- Field colours by post type: lesson cobalt, conversation tomato, meme sun, fill-in-the-blank mint, game grape, puzzle sky, smart review pink, video ink. They colour the media stage, the avatar and the story ring.
- Cobalt is also the brand and the primary action. Ink is the text and the secondary button border.
- Correct is green on a green tint, wrong is red on a red tint; never colour alone, always with a check or cross.
- Text on a field: ink, except white on cobalt, grape and ink (`onField`).

## Typography
One family, Bricolage Grotesque, in 500/700/800. Display is 800 with tight tracking; body 16px at 500. Spanish phrases are always the largest, heaviest line in a row, with English beneath in muted.

## Layout
Phone-first, 480px column centered on the web over a lavender ground. Posts are full-bleed white blocks with hairline borders and a 20px lavender gutter between them. 44px minimum touch targets.

## Elevation & Depth
Flat. Hairline borders define cards. Soft shadow only on stickers and speech bubbles, which sit on top of a field.

## Shapes
Rounded rectangles (18px) for answers, buttons and tiles; full circles for avatars, stories and stickers; 10-11px rounded squares for the logo mark, tilted -6 degrees.

## Components
- **Answer option:** lettered key (A/B/C), 2px line border; selected cobalt, correct green, wrong red, others dim.
- **Sticker:** emoji in a white disc, alternately rotated, standing in for illustration on the field.
- **Audio bar:** ink play disc, waveform in line colour that turns cobalt while playing.
- **Level track:** four steps A1 to B2, past steps cobalt with a check, current ink.
- **Primary button:** cobalt fill, white text, 52px high.

## Do's and Don'ts
- Do give a new post type its own field colour and avatar.
- Do keep one idea per screen region and let the colour field carry the mood.
- Don't use emoji as UI icons; they are content (stickers, stories, flags) only.
- Don't use cream or gradients; don't add hard offset shadows.
