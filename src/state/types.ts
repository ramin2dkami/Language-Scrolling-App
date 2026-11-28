import { Level, Phrase, Topic, Variety } from '../types';

export interface Attempt {
  postId: string;
  concepts: string[];
  correct: boolean;
  level: Level;
  at: number;
}

export interface SavedPhrase extends Phrase {
  id: string;
  postId?: string;
  savedAt: number;
}

export interface AppState {
  user: { email: string; name: string } | null;
  /** Passed the welcome screen (signed up or chose guest). */
  welcomed: boolean;
  /** Finished the post-signup onboarding (variety, level, topics). */
  onboarded: boolean;
  variety: Variety;
  level: Level;
  topics: Topic[];
  saved: SavedPhrase[];
  likes: string[];
  attempts: Attempt[];
  /** Interactive posts a signed-out guest has answered. */
  guestAnswers: number;
  levelChangedAt: number;
}

export const DEFAULT_STATE: AppState = {
  user: null,
  welcomed: false,
  onboarded: false,
  variety: 'mexico',
  level: 'A1',
  topics: ['food', 'music', 'everyday'],
  saved: [],
  likes: [],
  attempts: [],
  guestAnswers: 0,
  levelChangedAt: 0,
};

export const GUEST_FREE_ANSWERS = 3;
