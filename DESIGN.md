---
name: Language Scroll
description: A Spanish-learning feed where every kind of practice has its own colour.
colors:
  ink: "#0F1536"
  muted: "#5E6684"
  paper: "#FFFFFF"
  ground: "#F3F5FB"
  line: "#E3E7F3"
  cobalt: "#1F4BFF"
  cobalt-soft: "#E8EDFF"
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
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  chip: "12px"
  tile: "14px"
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
Sans-serif only, two roles. Headers (post names, questions, phrases, feedback titles) are Bricolage Grotesque 700 at 14px. Everything else (captions, translations, explanations, labels) is DM Sans 400 at 12px; buttons and answer options are DM Sans at 14px. Card text is never any other size, and hierarchy comes from weight and colour, not bold on everything. Spanish phrases sit in the 14px header style with English beneath at 12px in muted.

## Layout
Phone-first, 480px column centered on the web. A cobalt header holds only the variety flag and level pill (no logo or title). The stories row sits fixed under it while posts scroll. Posts are full-bleed white blocks with a 10px ground-coloured gutter between them. A post header carries avatar, handle, level tag and a bookmark that saves the post's phrases; there is no like button.

## Elevation & Depth
Flat. Hairline borders define cards. Soft shadow only on stickers and speech bubbles, which sit on top of a field.

## Shapes
Rounded rectangles (18px) for answers, buttons and tiles; full circles for avatars, stories and stickers; 10-11px rounded squares for the logo mark, tilted -6 degrees.

## Components
- **Answer option:** full-width outlined row, 12px radius, 14px regular text; selected cobalt, correct green with a check, wrong red with a cross, others dim.
- **Sticker:** emoji in a white disc, alternately rotated, standing in for illustration on the field.
- **Audio bar:** 40px ink play disc, waveform in line colour that turns cobalt while playing.
- **Level track:** four steps A1 to B2, past steps cobalt with a check, current ink.
- **Primary button:** cobalt fill, white text, 44px high.
- **Header pill:** white pill with the variety flag and a yellow level badge.
- **Stories:** 54px circles with a pale-blue ring; the active topic gets a cobalt ring and soft fill.

## Do's and Don'ts
- Do give a new post type its own field colour and avatar.
- Do keep one idea per screen region and let the colour field carry the mood.
- Don't use emoji as UI icons; they are content (stickers, stories, flags) only.
- Don't use cream or gradients; don't add hard offset shadows.
