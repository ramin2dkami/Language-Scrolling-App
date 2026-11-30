import React, { useMemo, useState } from 'react';
import { Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, font, radius } from '../theme';
import { baseId } from '../feed/buildFeed';
import { useStore } from '../state/store';
import { shuffle } from '../lib/util';
import { speak } from '../lib/speech';
import { Level, LessonPost, MatchPost, OrderPost, Phrase, Post, RegionalNote, Variety } from '../types';
import { AudioBar, BookmarkButton, Option, OptionState, PillButton, SceneView, Txt } from './ui';

const Media = (p: React.ComponentProps<typeof SceneView>) => <SceneView {...p} bleed />;

type Quiz = Extract<Post, { question: string }>;

export interface PostProps {
  post: Post;
  onGuestGate: () => void;
}

/** Records the outcome and enforces the guest limit. */
function useAnswer(post: Post, onGuestGate: () => void) {
  const store = useStore();
  const [done, setDone] = useState(false);
  const locked = store.guestLocked && !done;
  const report = (correct: boolean) => {
    if (done) return;
    setDone(true);
    store.recordAttempt({ postId: baseId(post.id), concepts: post.concepts, correct });
  };
  return { done, locked, report, gate: onGuestGate };
}

function LockedNotice({ onPress }: { onPress: () => void }) {
  return (
    <View style={s.locked}>
      <Txt style={{ fontFamily: font.bold, fontSize: 17, textAlign: 'center' }}>You've tried your free practice posts</Txt>
      <Txt style={{ color: colors.muted, textAlign: 'center', marginTop: 4 }}>Create a free account to keep going and track your progress.</Txt>
      <PillButton filled label="Create free account" onPress={onPress} style={{ marginTop: 12 }} />
    </View>
  );
}

function SavePhrase({ phrase, postId }: { phrase: Phrase; postId: string }) {
  const { isSaved, toggleSavePhrase } = useStore();
  const saved = isSaved(phrase.es);
  return (
    <PillButton
      label={saved ? '🔖 Saved' : '🔖 Save phrase'}
      onPress={() => toggleSavePhrase(phrase, baseId(postId))}
      style={{ borderColor: colors.text, alignSelf: 'flex-start', paddingVertical: 8, marginTop: 10 }}
      textStyle={{ color: colors.text, fontSize: 16 }}
    />
  );
}

const FLAG = { spain: '🇪🇸', mexico: '🇲🇽' } as const;
const VARIETY_NAME = { spain: 'Spain', mexico: 'Mexico' } as const;

/** Tap-to-reveal "how the other variety says it" line, shown after answering. */
function RegionalReveal({ regional }: { regional: RegionalNote }) {
  const [open, setOpen] = useState(false);
  const label = `${FLAG[regional.variety]} ${VARIETY_NAME[regional.variety]} says…`;
  return (
    <Pressable onPress={() => setOpen((o) => !o)} accessibilityRole="button" accessibilityLabel={label} style={s.regional}>
      <Txt style={{ fontFamily: font.bold }}>{open ? label : `${label} (tap)`}</Txt>
      {open && (
        <>
          <Txt style={{ fontFamily: font.bold, marginTop: 4 }}>
            {regional.es}
            {regional.en ? ` · ${regional.en}` : ''}
          </Txt>
          <Txt style={{ marginTop: 2, color: colors.muted }}>{regional.note}</Txt>
        </>
      )}
    </Pressable>
  );
}

function QuizBlock({ post, onGuestGate, hidden, onAnswered }: { post: Quiz; onGuestGate: () => void; hidden?: boolean; onAnswered?: () => void }) {
  const { done, locked, report } = useAnswer(post, onGuestGate);
  const [picked, setPicked] = useState<number | null>(null);
  if (hidden) return null;
  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    report(i === post.answer);
    onAnswered?.();
  };
  const state = (i: number): OptionState => {
    if (picked === null) return 'idle';
    if (i === post.answer) return 'correct';
    if (i === picked) return 'wrong';
    return 'dim';
  };
  const right = picked === post.answer;
  return (
    <View>
      {post.why ? <Txt style={s.why}>{post.why}</Txt> : null}
      <Txt style={s.question}>{post.question}</Txt>
      {locked ? (
        <LockedNotice onPress={onGuestGate} />
      ) : (
        <>
          {post.options.map((o, i) => (
            <Option key={i} label={o} state={state(i)} onPress={() => choose(i)} disabled={picked !== null} />
          ))}
          {picked !== null && (
            <View style={[s.feedback, { backgroundColor: right ? colors.greenSoft : colors.redSoft }]}>
              <View style={s.fbHead}>
                <View style={[s.badge, { backgroundColor: right ? colors.green : colors.red }]}>
                  <Text style={s.badgeText}>{right ? '✓' : '✗'}</Text>
                </View>
                <Txt style={s.fbTitle}>{right ? "That's it!" : 'Not quite'}</Txt>
              </View>
              {!right && (
                <Txt style={{ fontFamily: font.bold, marginTop: 6 }}>
                  Correct answer: {post.options[post.answer]}
                </Txt>
              )}
              <Txt style={{ marginTop: 4, lineHeight: 22 }}>{post.explanation}</Txt>
              {post.phrase && <SavePhrase phrase={post.phrase} postId={post.id} />}
              {post.regional && <RegionalReveal regional={post.regional} />}
            </View>
          )}
        </>
      )}
    </View>
  );
}

function LikeButton({ post }: { post: Post }) {
  const { likes, toggleLike } = useStore();
  const liked = likes.includes(baseId(post.id));
  return (
    <Pressable onPress={() => toggleLike(baseId(post.id))} accessibilityRole="button" accessibilityLabel={liked ? 'Unlike' : 'Like'} hitSlop={8}>
      <Text style={{ fontSize: 28, color: liked ? colors.red : colors.text }}>{liked ? '♥' : '♡'}</Text>
    </Pressable>
  );
}

/** Instagram-style action row under the media: like, listen (+waveform), save. */
function ActionRow({ post, audio }: { post: Post; audio?: string }) {
  const { variety, isSaved, toggleSavePhrase } = useStore();
  const phrase = 'phrase' in post ? post.phrase : undefined;
  const save = phrase ? <BookmarkButton saved={isSaved(phrase.es)} onPress={() => toggleSavePhrase(phrase, baseId(post.id))} /> : null;
  if (audio) return <AudioBar text={audio} variety={variety} left={<LikeButton post={post} />} right={save} />;
  return (
    <View style={s.actions}>
      <LikeButton post={post} />
      <View style={{ flex: 1 }} />
      {save}
    </View>
  );
}

function Conversation({ post, onGuestGate }: { post: Extract<Post, { type: 'conversation' | 'review' }>; onGuestGate: () => void }) {
  return (
    <>
      <Media scene={post.scene} />
      <ActionRow post={post} audio={post.audio} />
      <QuizBlock post={post} onGuestGate={onGuestGate} />
    </>
  );
}

function Meme({ post, onGuestGate }: { post: Extract<Post, { type: 'meme' }>; onGuestGate: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {post.panels.map((p, i) => (
        <View key={i} style={{ marginBottom: 8 }}>
          <Media scene={p.scene} height={150}>
            <View style={s.caption}><Text style={s.captionText}>{p.caption}</Text></View>
          </Media>
        </View>
      ))}
      <ActionRow post={post} audio={post.audio} />
      {open ? (
        <QuizBlock post={post} onGuestGate={onGuestGate} />
      ) : (
        <PillButton label="Explain the joke" onPress={() => setOpen(true)} style={{ marginTop: 12 }} textStyle={{ color: colors.text }} />
      )}
    </>
  );
}

function Cloze({ post, onGuestGate }: { post: Extract<Post, { type: 'cloze' }>; onGuestGate: () => void }) {
  return (
    <>
      <Media scene={post.scene} height={120} />
      <ActionRow post={post} />
      <Txt style={s.cloze}>{post.sentence}</Txt>
      <QuizBlock post={post} onGuestGate={onGuestGate} />
    </>
  );
}

function Video({ post, onGuestGate }: { post: Extract<Post, { type: 'video' }>; onGuestGate: () => void }) {
  const [watched, setWatched] = useState(false);
  const { videoId } = post.source;
  const canEmbed = Platform.OS === 'web' && !!videoId;
  return (
    <>
      {canEmbed ? (
        // iframe is web-only; native opens the original in the YouTube app/browser.
        React.createElement('iframe', {
          src: `https://www.youtube.com/embed/${videoId}`,
          style: { width: 'calc(100% + 28px)', marginLeft: -14, height: 320, border: 0 },
          allow: 'accelerometer; autoplay; encrypted-media; picture-in-picture',
          allowFullScreen: true,
          title: post.source.title,
        })
      ) : (
        <Media scene={post.scene} height={170}>
          <View style={s.caption}><Text style={s.captionText}>▶ {post.source.title}</Text></View>
        </Media>
      )}
      <ActionRow post={post} />
      <View style={s.credit}>
        <Txt style={{ color: colors.muted, flex: 1, fontSize: 14 }}>
          {post.sample ? 'Sample slot · ' : ''}Video by {post.source.creator} on YouTube
        </Txt>
        <Pressable onPress={() => { setWatched(true); Linking.openURL(post.source.url); }} accessibilityRole="link">
          <Txt style={{ color: colors.blue, fontFamily: font.bold, fontSize: 14 }}>Watch original ↗</Txt>
        </Pressable>
      </View>
      {post.sample && (
        <Txt style={{ color: colors.muted, fontSize: 13, marginTop: 4 }}>
          Placeholder: swap in a real Short (source.url + videoId) in src/content/posts.ts.
        </Txt>
      )}
      <View style={s.transcript}>
        <Txt style={{ fontFamily: font.bold, color: colors.muted, fontSize: 13 }}>WHAT'S SAID</Txt>
        <Txt style={{ fontSize: 18, fontFamily: font.bold }}>
          {watched ? `“${post.transcript}”` : 'Watch the clip, answer the question, then see the transcript.'}
        </Txt>
      </View>
      <QuizBlock post={post} onGuestGate={onGuestGate} onAnswered={() => setWatched(true)} />
    </>
  );
}

function Lesson({ post }: { post: LessonPost }) {
  const { variety, isSaved, toggleSavePhrase } = useStore();
  return (
    <>
      <Media scene={post.scene} height={140} />
      <ActionRow post={post} />
      <Txt style={s.title}>{post.title}</Txt>
      <Txt style={{ color: colors.muted, marginBottom: 6 }}>{post.intro}</Txt>
      {post.items.map((it) => (
        <View key={it.es} style={s.lessonRow}>
          <Pressable style={{ flex: 1 }} onPress={() => speak(it.es.replace('…', ''), variety)} accessibilityRole="button" accessibilityLabel={`Play ${it.es}`}>
            <Txt style={{ fontFamily: font.black, fontSize: 20 }}>🔊 {it.es}</Txt>
            <Txt style={{ color: colors.muted }}>{it.en}</Txt>
          </Pressable>
          <BookmarkButton saved={isSaved(it.es)} onPress={() => toggleSavePhrase(it, baseId(post.id))} />
        </View>
      ))}
    </>
  );
}

function Match({ post, onGuestGate }: { post: MatchPost; onGuestGate: () => void }) {
  const { done, locked, report } = useAnswer(post, onGuestGate);
  const right = useMemo(() => shuffle(post.pairs.map((p) => p.en)), [post]);
  const [sel, setSel] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  if (locked) return <><Txt style={s.title}>{post.title}</Txt><LockedNotice onPress={onGuestGate} /></>;
  const tapEn = (en: string) => {
    if (!sel || matched.includes(en)) return;
    const pair = post.pairs.find((p) => p.es === sel)!;
    if (pair.en === en) {
      const next = [...matched, en];
      setMatched(next);
      setSel(null);
      if (next.length === post.pairs.length) report(mistakes <= 1);
    } else {
      setMistakes((m) => m + 1);
      setWrong(en);
      setTimeout(() => setWrong(null), 600);
    }
  };
  const finished = matched.length === post.pairs.length;
  return (
    <>
      <Media scene={{ bg: '#FFC9A3', chars: ['🧩', '🎮'] }} height={100} />
      <ActionRow post={post} />
      <Txt style={s.title}>🧩 {post.title}</Txt>
      <Txt style={{ color: colors.muted, marginBottom: 6 }}>Tap a Spanish phrase, then its meaning.</Txt>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1 }}>
          {post.pairs.map((p) => (
            <Option key={p.es} label={p.es} disabled={matched.includes(p.en)}
              state={matched.includes(p.en) ? 'correct' : sel === p.es ? 'selected' : 'idle'} onPress={() => setSel(p.es)} />
          ))}
        </View>
        <View style={{ flex: 1 }}>
          {right.map((en) => (
            <Option key={en} label={en} disabled={matched.includes(en)}
              state={matched.includes(en) ? 'correct' : wrong === en ? 'wrong' : 'idle'} onPress={() => tapEn(en)} />
          ))}
        </View>
      </View>
      {finished && (
        <View style={[s.feedback, { backgroundColor: mistakes <= 1 ? colors.greenSoft : colors.redSoft }]}>
          <Txt style={s.fbTitle}>{mistakes === 0 ? "Perfect! That's it!" : mistakes === 1 ? 'Nice work!' : `Done, with ${mistakes} slips. These will come back.`}</Txt>
        </View>
      )}
    </>
  );
}

function Order({ post, onGuestGate }: { post: OrderPost; onGuestGate: () => void }) {
  const { done, locked, report } = useAnswer(post, onGuestGate);
  const bank = useMemo(() => shuffle([...post.words, ...(post.extra ?? [])].map((w, i) => ({ w, i }))), [post]);
  const [chosen, setChosen] = useState<{ w: string; i: number }[]>([]);
  const [result, setResult] = useState<boolean | null>(null);
  if (locked) return <><Txt style={s.title}>{post.prompt}</Txt><LockedNotice onPress={onGuestGate} /></>;
  const check = () => {
    const ok = chosen.map((c) => c.w).join(' ') === post.words.join(' ');
    setResult(ok);
    report(ok);
  };
  return (
    <>
      <Media scene={post.scene} height={100} />
      <ActionRow post={post} />
      <Txt style={s.title}>🧱 Build it in Spanish</Txt>
      <Txt style={{ fontFamily: font.bold, fontSize: 18 }}>“{post.prompt}”</Txt>
      <View style={s.slot}>
        {chosen.length === 0 && <Txt style={{ color: colors.muted }}>Tap the words below…</Txt>}
        {chosen.map((c) => (
          <Pressable key={c.i} onPress={() => result === null && setChosen(chosen.filter((x) => x.i !== c.i))} style={[s.chip, { backgroundColor: colors.blueSoft }]}>
            <Txt style={s.chipText}>{c.w}</Txt>
          </Pressable>
        ))}
      </View>
      <View style={s.bank}>
        {bank.filter((b) => !chosen.some((c) => c.i === b.i)).map((b) => (
          <Pressable key={b.i} onPress={() => result === null && setChosen([...chosen, b])} style={s.chip}>
            <Txt style={s.chipText}>{b.w}</Txt>
          </Pressable>
        ))}
      </View>
      {result === null ? (
        <PillButton filled label="Check" disabled={!chosen.length} onPress={check} style={{ marginTop: 12 }} />
      ) : (
        <View style={[s.feedback, { backgroundColor: result ? colors.greenSoft : colors.redSoft }]}>
          <Txt style={s.fbTitle}>{result ? "That's it!" : 'Not quite'}</Txt>
          {!result && <Txt style={{ marginTop: 4 }}>Correct answer: {post.words.join(' ')}</Txt>}
        </View>
      )}
    </>
  );
}

const TYPE_LABEL: Record<Post['type'], string> = {
  conversation: 'Conversation', meme: 'Meme', cloze: 'Fill in the blank', video: 'From the wild',
  lesson: 'Lesson', match: 'Game', order: 'Puzzle', review: 'Smart review',
};
const HANDLE: Record<Post['type'], { name: string; emoji: string; ring: string }> = {
  conversation: { name: 'dialogos', emoji: '🎧', ring: '#F8786B' },
  meme: { name: 'memes.es', emoji: '😂', ring: '#FFD45C' },
  cloze: { name: 'practica', emoji: '✍️', ring: '#7FD6B2' },
  video: { name: 'en.la.calle', emoji: '🎬', ring: '#CBB8FF' },
  lesson: { name: 'lo.basico', emoji: '📘', ring: '#9CC7FF' },
  match: { name: 'juegos', emoji: '🎮', ring: '#FFC9A3' },
  order: { name: 'rompecabezas', emoji: '🧩', ring: '#7FD6B2' },
  review: { name: 'tu.repaso', emoji: '🔁', ring: '#F8786B' },
};

const REGION: Record<Variety, { flag: string; label: string }> = {
  mexico: { flag: '🇲🇽', label: 'Mexico' },
  spain: { flag: '🇪🇸', label: 'Spain' },
};

/** Small "🇲🇽 Mexico · Sofía" chip for spoken posts. */
function SpeakerChip({ post }: { post: Post }) {
  const { variety } = useStore();
  if (post.type === 'lesson' || post.type === 'match' || post.type === 'order') return null;
  const region = post.speaker?.region ?? post.variety ?? variety;
  const r = REGION[region];
  const name = post.speaker?.name;
  return (
    <View style={s.speaker} accessibilityLabel={`Speaker from ${r.label}${name ? `, ${name}` : ''}`}>
      <Text style={{ fontSize: 12 }}>{r.flag}</Text>
      <Txt style={s.speakerText}>{r.label}{name ? ` · ${name}` : ''}</Txt>
    </View>
  );
}

export function PostCard({ post, onGuestGate }: PostProps) {
  let body: React.ReactNode;
  switch (post.type) {
    case 'conversation':
    case 'review': body = <Conversation post={post} onGuestGate={onGuestGate} />; break;
    case 'meme': body = <Meme post={post} onGuestGate={onGuestGate} />; break;
    case 'cloze': body = <Cloze post={post} onGuestGate={onGuestGate} />; break;
    case 'video': body = <Video post={post} onGuestGate={onGuestGate} />; break;
    case 'lesson': body = <Lesson post={post} />; break;
    case 'match': body = <Match post={post} onGuestGate={onGuestGate} />; break;
    case 'order': body = <Order post={post} onGuestGate={onGuestGate} />; break;
  }
  const h = HANDLE[post.type];
  const name = post.type === 'video' ? post.source.creator.toLowerCase().replace(/\s+/g, '.') : h.name;
  return (
    <View style={s.post}>
      <View style={s.postHead}>
        <View style={[s.ring, { borderColor: h.ring }]}><Text style={{ fontSize: 18 }}>{h.emoji}</Text></View>
        <View style={{ flex: 1 }}>
          <Txt style={s.handle}>{name}</Txt>
          <Txt style={s.sub}>{TYPE_LABEL[post.type]} · {post.level}</Txt>
        </View>
        <SpeakerChip post={post} />
      </View>
      <View style={s.postBody}>{body}</View>
    </View>
  );
}

const s = StyleSheet.create({
  post: { backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEF0F6', paddingBottom: 18 },
  postHead: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 10 },
  ring: { width: 38, height: 38, borderRadius: 19, borderWidth: 2.5, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  handle: { fontFamily: font.black, fontSize: 15, lineHeight: 18 },
  sub: { fontFamily: font.regular, fontSize: 13, color: colors.muted, lineHeight: 16 },
  speaker: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.blueSoft, borderRadius: 12, paddingVertical: 3, paddingHorizontal: 8 },
  speakerText: { fontFamily: font.bold, fontSize: 12, color: colors.text },
  postBody: { paddingHorizontal: 14 },
  actions: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 12 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8, paddingHorizontal: 4 },
  meta: { fontFamily: font.bold, fontSize: 13, color: colors.muted },
  question: { fontFamily: font.black, fontSize: 22, marginTop: 12, lineHeight: 28 },
  title: { fontFamily: font.black, fontSize: 24, marginTop: 12 },
  cloze: { fontFamily: font.black, fontSize: 24, marginTop: 12, color: colors.blue },
  why: { color: colors.muted, fontSize: 13, marginBottom: 6 },
  regional: { marginTop: 12, padding: 10, borderRadius: radius.inner, backgroundColor: colors.card ?? '#fff' },
  feedback: { borderRadius: radius.inner, padding: 14, marginTop: 14 },
  fbHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  fbTitle: { fontFamily: font.black, fontSize: 22 },
  badge: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontFamily: font.black, fontSize: 17 },
  locked: { backgroundColor: colors.blueSoft, borderRadius: radius.inner, padding: 16, marginTop: 12 },
  caption: { backgroundColor: '#fff', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 16, marginBottom: 10, maxWidth: '90%' },
  captionText: { fontFamily: font.black, fontSize: 18, color: colors.text, textAlign: 'center' },
  credit: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  transcript: { backgroundColor: colors.surface, borderRadius: radius.inner, padding: 12, marginTop: 8, gap: 2 },
  lessonRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#EEF0F8' },
  slot: { minHeight: 56, borderBottomWidth: 2, borderColor: colors.line, flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingVertical: 10, marginTop: 10, alignItems: 'center' },
  bank: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  chip: { borderWidth: 2.5, borderColor: colors.blue, borderRadius: 14, paddingVertical: 8, paddingHorizontal: 14, backgroundColor: '#fff' },
  chipText: { fontFamily: font.bold, fontSize: 18, color: colors.blue },
  footer: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 14, paddingHorizontal: 4 },
});
