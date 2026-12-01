import React, { useMemo, useState } from 'react';
import { Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, font, onField, radius } from '../theme';
import { baseId } from '../feed/buildFeed';
import { useStore } from '../state/store';
import { shuffle } from '../lib/util';
import { speak } from '../lib/speech';
import { Level, LessonPost, MatchPost, OrderPost, Phrase, Post, Variety } from '../types';
import { Icon } from './Icon';
import { AudioBar, BookmarkButton, Option, OptionState, PillButton, SceneView, ToneContext, Txt } from './ui';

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
      <Txt style={s.lockedTitle}>You've used your free practice</Txt>
      <Txt style={{ color: '#fff', marginTop: 4, opacity: 0.9, fontSize: 12, lineHeight: 17 }}>Create a free account to keep going and track your progress.</Txt>
      <PillButton tone="light" label="Create free account" onPress={onPress} style={{ marginTop: 14 }} />
    </View>
  );
}

function SavePhrase({ phrase, postId }: { phrase: Phrase; postId: string }) {
  const { isSaved, toggleSavePhrase } = useStore();
  const saved = isSaved(phrase.es);
  return (
    <PillButton
      label={saved ? 'Saved' : 'Save phrase'}
      icon="bookmark"
      iconFilled={saved}
      onPress={() => toggleSavePhrase(phrase, baseId(postId))}
      style={{ alignSelf: 'flex-start', minHeight: 36, paddingVertical: 6, paddingHorizontal: 14, marginTop: 10 }}
      textStyle={{ fontSize: 12 }}
    />
  );
}

function Feedback({ right, title, children }: { right: boolean; title: string; children?: React.ReactNode }) {
  return (
    <View style={[s.feedback, { backgroundColor: right ? colors.greenSoft : colors.redSoft }]} accessibilityLiveRegion="polite">
      <View style={s.fbHead}>
        <View style={[s.badge, { backgroundColor: right ? colors.green : colors.red }]}>
          <Icon name={right ? 'check' : 'close'} size={14} color="#fff" stroke={3} />
        </View>
        <Txt style={s.fbTitle}>{title}</Txt>
      </View>
      {children}
    </View>
  );
}

function QuizBlock({ post, onGuestGate, hidden, onAnswered }: { post: Quiz; onGuestGate: () => void; hidden?: boolean; onAnswered?: () => void }) {
  const { locked, report } = useAnswer(post, onGuestGate);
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
            <Feedback right={right} title={right ? "That's it!" : 'Not quite'}>
              {!right && <Txt style={s.fbText}>Correct answer: {post.options[post.answer]}</Txt>}
              <Txt style={s.fbText}>{post.explanation}</Txt>
              {post.phrase && <SavePhrase phrase={post.phrase} postId={post.id} />}
            </Feedback>
          )}
        </>
      )}
    </View>
  );
}

/** Header bookmark: saves the post's phrase, or every phrase in a lesson. Hidden when a post has none. */
function PostBookmark({ post }: { post: Post }) {
  const { isSaved, toggleSavePhrase } = useStore();
  const phrases: Phrase[] = post.type === 'lesson' ? post.items : 'phrase' in post && post.phrase ? [post.phrase] : [];
  if (!phrases.length) return null;
  const saved = phrases.every((p) => isSaved(p.es));
  const toggle = () => phrases.forEach((p) => { if (isSaved(p.es) === saved) toggleSavePhrase(p, baseId(post.id)); });
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={saved ? 'Remove saved phrases' : 'Save phrases'}
      accessibilityState={{ selected: saved }}
      onPress={toggle}
      hitSlop={8}
      style={s.bookmark}
    >
      <Icon name="bookmark" size={24} color={saved ? colors.cobalt : colors.ink} filled={saved} />
    </Pressable>
  );
}

/** Audio posts get the listen bar under the media; there is no like or save here. */
function ActionRow({ post, audio }: { post: Post; audio?: string }) {
  const { variety } = useStore();
  if (!audio) return null;
  return <AudioBar text={audio} variety={variety} />;
}

function Conversation({ post, onGuestGate }: { post: Extract<Post, { type: 'conversation' | 'review' }>; onGuestGate: () => void }) {
  return (
    <>
      <Media scene={post.scene} height={210} />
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
        <View key={i} style={{ marginBottom: 4 }}>
          <Media scene={p.scene} height={150}>
            <View style={s.caption}><Text style={s.captionText}>{p.caption}</Text></View>
          </Media>
        </View>
      ))}
      <ActionRow post={post} audio={post.audio} />
      {open ? (
        <QuizBlock post={post} onGuestGate={onGuestGate} />
      ) : (
        <PillButton label="Explain the joke" onPress={() => setOpen(true)} style={{ marginTop: 10 }} />
      )}
    </>
  );
}

function Cloze({ post, onGuestGate }: { post: Extract<Post, { type: 'cloze' }>; onGuestGate: () => void }) {
  const tone = React.useContext(ToneContext);
  const [before, after] = post.sentence.split('___');
  return (
    <>
      <View style={[s.clozeStage, { backgroundColor: tone }]}>
        <Text style={[s.clozeText, { color: onField(tone) }]}>
          {before}
          <Text style={s.blank}>{'      '}</Text>
          {after}
        </Text>
      </View>
      <ActionRow post={post} />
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
        <Media scene={post.scene} height={190}>
          <View style={s.caption}><Text style={s.captionText}>{post.source.title}</Text></View>
        </Media>
      )}
      <ActionRow post={post} />
      <View style={s.credit}>
        <Txt style={{ color: colors.muted, flex: 1, fontSize: 12, lineHeight: 17 }}>
          {post.sample ? 'Sample slot · ' : ''}Video by {post.source.creator} on YouTube
        </Txt>
        <Pressable onPress={() => { setWatched(true); Linking.openURL(post.source.url); }} accessibilityRole="link" hitSlop={8}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Txt style={{ color: colors.cobalt, fontFamily: font.bold, fontSize: 12 }}>Watch original</Txt>
            <Icon name="arrowUpRight" size={14} color={colors.cobalt} stroke={2.5} />
          </View>
        </Pressable>
      </View>
      {post.sample && (
        <Txt style={{ color: colors.muted, fontSize: 12, lineHeight: 17, marginTop: 4 }}>
          Placeholder: swap in a real Short (source.url + videoId) in src/content/posts.ts.
        </Txt>
      )}
      <View style={s.transcript}>
        <Txt style={{ color: colors.muted, fontSize: 12, lineHeight: 17 }}>What's said</Txt>
        <Txt style={{ fontSize: 14, fontFamily: font.bold }}>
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
      <Media scene={post.scene} height={160} />
      <ActionRow post={post} />
      <Txt style={s.title}>{post.title}</Txt>
      <Txt style={s.intro}>{post.intro}</Txt>
      {post.items.map((it) => (
        <View key={it.es} style={s.lessonRow}>
          <Pressable style={{ flex: 1 }} onPress={() => speak(it.es.replace('…', ''), variety)} accessibilityRole="button" accessibilityLabel={`Play ${it.es}`}>
            <View style={s.lessonText}>
              <View style={s.speaker}><Icon name="speaker" size={16} color="#fff" /></View>
              <View style={{ flex: 1 }}>
                <Txt style={{ fontFamily: font.black }}>{it.es}</Txt>
                <Txt style={{ color: colors.muted, fontSize: 12, lineHeight: 17 }}>{it.en}</Txt>
              </View>
            </View>
          </Pressable>
          <BookmarkButton saved={isSaved(it.es)} onPress={() => toggleSavePhrase(it, baseId(post.id))} />
        </View>
      ))}
    </>
  );
}

function Match({ post, onGuestGate }: { post: MatchPost; onGuestGate: () => void }) {
  const { locked, report } = useAnswer(post, onGuestGate);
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
      <Media scene={{ bg: '', chars: ['🧩', '🎮'] }} height={110} />
      <ActionRow post={post} />
      <Txt style={s.title}>{post.title}</Txt>
      <Txt style={s.intro}>Tap a Spanish phrase, then its meaning.</Txt>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1 }}>
          {post.pairs.map((p) => (
            <Option key={p.es} center label={p.es} disabled={matched.includes(p.en)}
              state={matched.includes(p.en) ? 'correct' : sel === p.es ? 'selected' : 'idle'} onPress={() => setSel(p.es)} />
          ))}
        </View>
        <View style={{ flex: 1 }}>
          {right.map((en) => (
            <Option key={en} center label={en} disabled={matched.includes(en)}
              state={matched.includes(en) ? 'correct' : wrong === en ? 'wrong' : 'idle'} onPress={() => tapEn(en)} />
          ))}
        </View>
      </View>
      {finished && (
        <Feedback right={mistakes <= 1} title={mistakes === 0 ? 'Perfect!' : mistakes === 1 ? 'Nice work!' : `Done, with ${mistakes} slips`}>
          {mistakes > 1 && <Txt style={s.fbText}>These will come back in your feed.</Txt>}
        </Feedback>
      )}
    </>
  );
}

function Order({ post, onGuestGate }: { post: OrderPost; onGuestGate: () => void }) {
  const { locked, report } = useAnswer(post, onGuestGate);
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
      <Media scene={post.scene} height={110} />
      <ActionRow post={post} />
      <Txt style={s.title}>Build it in Spanish</Txt>
      <Txt style={{ fontFamily: font.bold }}>“{post.prompt}”</Txt>
      <View style={s.slot}>
        {chosen.length === 0 && <Txt style={{ color: colors.muted, fontSize: 12, lineHeight: 17 }}>Tap the words below…</Txt>}
        {chosen.map((c) => (
          <Pressable key={c.i} accessibilityRole="button" onPress={() => result === null && setChosen(chosen.filter((x) => x.i !== c.i))} style={[s.chip, { backgroundColor: colors.cobaltSoft, borderColor: colors.cobalt }]}>
            <Txt style={s.chipText}>{c.w}</Txt>
          </Pressable>
        ))}
      </View>
      <View style={s.bank}>
        {bank.filter((b) => !chosen.some((c) => c.i === b.i)).map((b) => (
          <Pressable key={b.i} accessibilityRole="button" onPress={() => result === null && setChosen([...chosen, b])} style={s.chip}>
            <Txt style={s.chipText}>{b.w}</Txt>
          </Pressable>
        ))}
      </View>
      {result === null ? (
        <PillButton filled label="Check" disabled={!chosen.length} onPress={check} style={{ marginTop: 14 }} />
      ) : (
        <Feedback right={result} title={result ? "That's it!" : 'Not quite'}>
          {!result && <Txt style={s.fbText}>Correct answer: {post.words.join(' ')}</Txt>}
        </Feedback>
      )}
    </>
  );
}

const TYPE_LABEL: Record<Post['type'], string> = {
  conversation: 'Conversation', meme: 'Meme', cloze: 'Fill in the blank', video: 'From the wild',
  lesson: 'Lesson', match: 'Game', order: 'Puzzle', review: 'Smart review',
};

/** Field colour + avatar per post type: the colour tells you what kind of practice this is. */
export const FIELD: Record<Post['type'], { name: string; emoji: string; tone: string }> = {
  conversation: { name: 'dialogos', emoji: '🎧', tone: colors.tomato },
  meme: { name: 'memes.es', emoji: '😂', tone: colors.sun },
  cloze: { name: 'practica', emoji: '✍️', tone: colors.mint },
  video: { name: 'en.la.calle', emoji: '🎬', tone: colors.ink },
  lesson: { name: 'lo.basico', emoji: '📘', tone: colors.cobalt },
  match: { name: 'juegos', emoji: '🎮', tone: colors.grape },
  order: { name: 'rompecabezas', emoji: '🧩', tone: colors.sky },
  review: { name: 'tu.repaso', emoji: '🔁', tone: colors.pink },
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
    <View style={s.speakerChip} accessibilityLabel={`Speaker from ${r.label}${name ? `, ${name}` : ''}`}>
      <Text style={{ fontSize: 12 }}>{r.flag}</Text>
      <Txt style={s.speakerChipText}>{r.label}{name ? ` · ${name}` : ''}</Txt>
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
  const h = FIELD[post.type];
  const name = post.type === 'video' ? post.source.creator.toLowerCase().replace(/\s+/g, '.') : h.name;
  return (
    <ToneContext.Provider value={h.tone}>
      <View style={s.post}>
        <View style={s.postHead}>
          <View style={[s.avatar, { backgroundColor: h.tone }]}><Text style={{ fontSize: 18 }}>{h.emoji}</Text></View>
          <View style={{ flex: 1 }}>
            <Txt style={s.handle}>{name}</Txt>
            <Txt style={s.sub}>{TYPE_LABEL[post.type]}</Txt>
          </View>
          <View style={s.levelTag}><Text style={s.levelText}>{post.level}</Text></View>
          <PostBookmark post={post} />
        </View>
        <View style={s.postBody}>
          <SpeakerChip post={post} />
          {body}
        </View>
      </View>
    </ToneContext.Provider>
  );
}

const s = StyleSheet.create({
  post: { backgroundColor: colors.paper, marginBottom: 10, paddingBottom: 14 },
  postHead: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingTop: 12, paddingBottom: 10 },
  avatar: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  handle: { fontFamily: font.black, fontSize: 14, lineHeight: 18 },
  sub: { fontFamily: font.regular, fontSize: 12, color: colors.muted, lineHeight: 16 },
  levelTag: { borderRadius: radius.pill, backgroundColor: colors.cobaltSoft, paddingVertical: 3, paddingHorizontal: 10 },
  levelText: { fontFamily: font.bold, fontSize: 12, color: colors.cobalt },
  bookmark: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', marginRight: -6 },
  postBody: { paddingHorizontal: 14 },
  question: { fontFamily: font.black, fontSize: 14, marginTop: 12, marginBottom: 2, lineHeight: 20 },
  title: { fontFamily: font.black, fontSize: 14, lineHeight: 20, marginTop: 10 },
  intro: { color: colors.muted, fontSize: 12, lineHeight: 17, marginBottom: 4 },
  feedback: { borderRadius: radius.tile, padding: 12, marginTop: 12 },
  fbText: { fontSize: 12, lineHeight: 17, marginTop: 4 },
  why: { color: colors.muted, fontSize: 12, lineHeight: 17, marginTop: 8 },
  speakerChip: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.cobaltSoft, borderRadius: 12, paddingVertical: 3, paddingHorizontal: 8 },
  speakerChipText: { fontFamily: font.bold, fontSize: 12, lineHeight: 16, color: colors.ink },
  fbHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  fbTitle: { fontFamily: font.black, fontSize: 14, lineHeight: 20 },
  badge: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  locked: { backgroundColor: colors.cobalt, borderRadius: radius.tile, padding: 18, marginTop: 14 },
  lockedTitle: { fontFamily: font.black, fontSize: 14, color: '#fff', lineHeight: 20 },
  caption: { backgroundColor: '#fff', borderRadius: 18, paddingVertical: 8, paddingHorizontal: 16, marginBottom: 12, maxWidth: '90%' },
  captionText: { fontFamily: font.bold, fontSize: 14, lineHeight: 20, color: colors.ink, textAlign: 'center' },
  credit: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  transcript: { backgroundColor: colors.ground, borderRadius: radius.tile, padding: 14, marginTop: 10, gap: 2 },
  clozeStage: { marginHorizontal: -14, minHeight: 120, paddingHorizontal: 22, paddingVertical: 28, justifyContent: 'center' },
  clozeText: { fontFamily: font.black, fontSize: 14, lineHeight: 24 },
  blank: { backgroundColor: '#fff', color: colors.ink },
  lessonText: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  speaker: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  lessonRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.line },
  slot: { minHeight: 60, borderBottomWidth: 2, borderColor: colors.line, flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingVertical: 10, marginTop: 10, alignItems: 'center' },
  bank: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  chip: { borderWidth: 1.5, borderColor: colors.line, borderRadius: radius.chip, paddingVertical: 8, paddingHorizontal: 12, backgroundColor: '#fff' },
  chipText: { fontFamily: font.regular, fontSize: 14, lineHeight: 20 },
});
