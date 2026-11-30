export type Level = 'A1' | 'A2' | 'B1' | 'B2';
export const LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2'];
export type Variety = 'mexico' | 'spain';
export type Topic = 'basics' | 'food' | 'music' | 'everyday' | 'travel';

export const TOPICS: { id: Topic; label: string; emoji: string }[] = [
  { id: 'food', label: 'Food', emoji: '🌮' },
  { id: 'music', label: 'Music', emoji: '🎵' },
  { id: 'everyday', label: 'Everyday life', emoji: '📅' },
  { id: 'travel', label: 'Travel', emoji: '🧳' },
];

/** Playful stand-in for the 3D illustrations: a coloured stage with emoji "characters". */
export interface Scene {
  bg: string;
  chars: string[];
  bubbles?: string[];
  prop?: string;
}

export interface Phrase {
  es: string;
  en: string;
}

interface PostBase {
  id: string;
  level: Level;
  topic: Topic;
  /** Vocabulary / concept ids this post exercises (drives smart quizzes + progress). */
  concepts: string[];
  /** Restrict to one Spanish variety; omitted = both. */
  variety?: Variety;
  /** Who is speaking. Region defaults to `variety`, or the learner's variety when shared. */
  speaker?: { name?: string; region: Variety };
  /** Why the feed is showing this post (set by buildFeed), e.g. "You missed 'tengo' earlier". */
  why?: string;
}

/** How the other Spanish variety says the same thing. */
export interface RegionalNote {
  /** The variety that uses `es`. */
  variety: Variety;
  es: string;
  en?: string;
  /** One-line difference in meaning or tone. */
  note: string;
}

interface QuizFields {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  phrase?: Phrase;
  regional?: RegionalNote;
}

export interface ConversationPost extends PostBase, QuizFields {
  type: 'conversation';
  scene: Scene;
  /** Text read out by text-to-speech. */
  audio: string;
}

export interface MemePost extends PostBase, QuizFields {
  type: 'meme';
  panels: { scene: Scene; caption: string }[];
  audio: string;
}

export interface ClozePost extends PostBase, QuizFields {
  type: 'cloze';
  sentence: string; // with ___
  scene: Scene;
}

export interface VideoPost extends PostBase, QuizFields {
  type: 'video';
  source: { platform: 'youtube'; url: string; videoId?: string; creator: string; title: string };
  /** What is said in the clip (used for the quiz / shown after answering). */
  transcript: string;
  scene: Scene;
  sample?: boolean;
}

export interface LessonPost extends PostBase {
  type: 'lesson';
  title: string;
  intro: string;
  scene: Scene;
  items: Phrase[];
}

export interface MatchPost extends PostBase {
  type: 'match';
  title: string;
  pairs: Phrase[];
}

export interface OrderPost extends PostBase {
  type: 'order';
  prompt: string; // English sentence to build in Spanish
  words: string[]; // correct order
  extra?: string[]; // distractors
  scene: Scene;
}

export interface ReviewPost extends PostBase, QuizFields {
  type: 'review';
  scene: Scene;
  audio: string;
}

export type Post =
  | ConversationPost
  | MemePost
  | ClozePost
  | VideoPost
  | LessonPost
  | MatchPost
  | OrderPost
  | ReviewPost;

export interface VocabEntry {
  id: string;
  es: string;
  en: string;
  level: Level;
  topic: Topic;
  emoji: string;
}
