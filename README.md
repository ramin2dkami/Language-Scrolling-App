# Language Scroll

An Instagram-style feed for learning Spanish: pick your variety (Mexico / Spain), level (A1–B2) and topics, then scroll through interactive posts — conversations with audio, memes ("Explain the joke"), fill-in-the-blanks, matching games, sentence-building puzzles, beginner lessons and quizzes on embedded creator videos.

One Expo (React Native + react-native-web) codebase runs on **iOS, Android and web**.

## Run it

```bash
npm install
npm run web      # http://localhost:8081
npm start        # Expo dev server: press i / a, or scan the QR in Expo Go
npm run typecheck
```

Build a static web bundle with `npx expo export --platform web` (output in `dist/`).

## What's in v1

| Requirement | Where |
|---|---|
| Welcome / sign-up first, then onboarding (variety, level, topics) for new accounts; all editable later in Profile → Settings | `Auth.tsx`, `Preferences.tsx`, `Settings.tsx`, flow in `App.tsx` |
| Instagram-style feed (stories row to focus a topic, post header, full-width media, like/listen/save action row); mixed infinite scroll, tailored to level/topics/variety; A1 starts with basics lessons | `src/feed/buildFeed.ts`, `src/screens/Feed.tsx` |
| Post types: conversation+audio, meme, cloze, lesson, match game, word-order puzzle, video, smart review | `src/components/posts.tsx` |
| Wrong answer shows the correct answer + explanation; "Save phrase" | `QuizBlock` in `posts.tsx` |
| Smart quizzes: missed concepts come back as review posts every few posts | `weakConcepts` in `src/state/progress.ts`, `makeReviewPost` in `buildFeed.ts` |
| Progress: average comprehension score, level-up nudge (≥10 answers at ≥85%) | `progress.ts`, Profile screen, feed banner |
| Likes only (a content-preference signal) | `toggleLike` in `src/state/store.tsx` |
| Saved phrases + "Listen again" practice | `Saved.tsx`, `Practice.tsx` |
| Guests can try 3 interactive posts, then are asked to sign up (scrolling stays free) | `GUEST_FREE_ANSWERS` in `src/state/types.ts` |
| Audio | `expo-speech` text-to-speech (es-MX / es-ES) |

Colors follow the reference mockups (royal-blue header with a variety · level pill, chunky Nunito, outlined blue pills) while the feed layout follows Instagram's structure, outlined blue pill buttons, green "That's it!" feedback, Feed / Saved / Profile tabs.

## What is a stand-in and needs real services

- **Illustrations** are emoji "scenes" on coloured stages. Swap `SceneView` (`src/components/ui.tsx`) to render real 3D/clay art (add an optional `image` to `Scene`).
- **Accounts are local to the device.** `signIn` in `src/state/store.tsx` just stores name + email in AsyncStorage. For real accounts, back it with Supabase/Firebase Auth and sync `AppState`. Likes, attempts and saved phrases are also local until then.
- **Content is a hand-written seed set** (`src/content/posts.ts`, vocab in `vocab.ts`). AI generation plugs in through the `ContentSource` interface in `buildFeed.ts`: implement `getPosts({level, topics, variety, weak})` by calling a **server-side** endpoint that asks the Claude API for posts in the `Post` JSON shape (validate before showing). Keep the API key on the server, never in the app.
- **Embedded videos**: the two video posts are marked `sample: true` with placeholder URLs. Put real YouTube Shorts in `source.url` + `source.videoId` (web embeds an iframe; native opens the original). Always credit the creator and link the source, as the card does. Transcripts can be fetched/generated server-side later; creators posting directly is future work.
- **Audio** uses the device's built-in voices, so quality varies by platform.
- No ads, no payments (free for v1).

## Layout

```
App.tsx                 shell: header, tabs, overlays
src/content/            vocab + seed posts
src/feed/buildFeed.ts   eligibility, review injection, ContentSource
src/state/              persisted store, progress maths
src/components/         ui kit, post cards, header/tab bar
src/screens/            Preferences, Feed, Saved, Practice, Profile, Auth
```
