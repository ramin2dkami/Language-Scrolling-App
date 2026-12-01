import { SEED_POSTS } from '../content/posts';
import { VOCAB, vocabById } from '../content/vocab';
import { LEVELS, Level, Post, ReviewPost, Topic, Variety } from '../types';
import { shuffle } from '../lib/util';

export interface FeedOptions {
  level: Level;
  topics: Topic[];
  variety: Variety;
  weak: string[];
  /** Show only this topic (a tapped "story"). */
  only?: Topic;
}

/**
 * Source of lessons/quizzes/games. v1 ships a hand-written seed set plus
 * locally generated review quizzes. `ContentSource` is the seam where an
 * AI-backed generator (server-side Claude API call) plugs in: return more `Post`s
 * for a level/topic set and they flow through the same feed.
 */
export interface ContentSource {
  getPosts(opts: FeedOptions): Promise<Post[]> | Post[];
}

export const seedSource: ContentSource = { getPosts: () => SEED_POSTS };

function eligible(p: Post, o: FeedOptions) {
  if (p.variety && p.variety !== o.variety) return false;
  const li = LEVELS.indexOf(p.level);
  const mine = LEVELS.indexOf(o.level);
  if (li > mine || li < mine - 1) return false; // current level + one below for review
  if (o.only) return p.topic === o.only;
  return p.topic === 'basics' || o.topics.includes(p.topic);
}

/** A smart quiz built from vocab the learner keeps missing. */
export function makeReviewPost(conceptId: string, variety: Variety, nonce: number): ReviewPost | null {
  const entry = vocabById(conceptId);
  if (!entry) return null;
  const pool = VOCAB.filter((x) => x.id !== entry.id && (variety === 'mexico' ? x.id !== 'te-apetece' : x.id !== 'te-late'));
  const wrong = shuffle(pool).slice(0, 2).map((x) => x.en);
  const options = shuffle([entry.en, ...wrong]);
  return {
    id: `review-${entry.id}-${nonce}`,
    type: 'review',
    level: entry.level,
    topic: entry.topic,
    concepts: [entry.id],
    scene: { bg: '#FFC9A3', chars: [entry.emoji, '🔁'] },
    audio: entry.es.replace('…', ''),
    question: `Smart review: what does "${entry.es}" mean?`,
    options,
    answer: options.indexOf(entry.en),
    explanation: `"${entry.es}" means "${entry.en}". You missed this one recently, so it came back.`,
    phrase: { es: entry.es, en: entry.en },
    why: `You missed "${entry.es.replace('…', '')}" earlier`,
  };
}

const LESSON_FIRST = (p: Post) => (p.type === 'lesson' ? 0 : 1);

/** Builds one "page" of the feed. Call repeatedly (with a new page number) for infinite scroll. */
export async function buildFeedPage(opts: FeedOptions, page: number, source: ContentSource = seedSource): Promise<Post[]> {
  const all = (await source.getPosts(opts)).filter((p) => eligible(p, opts));
  let posts = shuffle(all);
  // Beginners get fundamentals first on the first page.
  if (page === 0 && opts.level === 'A1') posts = [...posts].sort((a, b) => LESSON_FIRST(a) - LESSON_FIRST(b)).slice(0, posts.length);
  const out: Post[] = [];
  const weak = [...opts.weak];
  posts.forEach((p, i) => {
    out.push({ ...p, id: `${p.id}~${page}`, why: p.level === opts.level && p.type !== 'lesson' ? `Matches your ${opts.level} level` : undefined });
    if ((i + 1) % 4 === 0 && weak.length) {
      const r = makeReviewPost(weak.shift()!, opts.variety, page * 100 + i);
      if (r) out.push(r);
    }
  });
  return out;
}

/** Strip the page suffix to recover the original post id (for likes etc.). */
export const baseId = (id: string) => id.split('~')[0];
