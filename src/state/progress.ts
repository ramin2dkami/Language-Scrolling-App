import { LEVELS, Level } from '../types';
import { Attempt } from './types';
import { vocabById } from '../content/vocab';

const WINDOW = 20;

/** Attempts made since the learner last changed level. */
export function currentAttempts(attempts: Attempt[], since: number) {
  return attempts.filter((a) => a.at >= since);
}

export function averageScore(attempts: Attempt[]): number | null {
  const recent = attempts.slice(-WINDOW);
  if (!recent.length) return null;
  return Math.round((recent.filter((a) => a.correct).length / recent.length) * 100);
}

/** Concept id -> weakness score; > 0 means the learner struggles with it. */
export function weakConcepts(attempts: Attempt[]): string[] {
  const score = new Map<string, number>();
  const ordered = [...attempts].sort((a, b) => a.at - b.at);
  for (const a of ordered) {
    for (const c of a.concepts) {
      const prev = score.get(c) ?? 0;
      // A mistake counts double; each success pays down the debt.
      score.set(c, a.correct ? Math.max(prev - 1, -3) : prev + 2);
    }
  }
  return [...score.entries()].filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).map(([c]) => c);
}

export interface LevelUpNudge { next: Level; avg: number }

export const LEVEL_UP_MIN_ANSWERS = 10;
export const LEVEL_UP_MIN_SCORE = 85;

export interface LevelProgress {
  next: Level | null;
  /** Answers made since the level last changed. */
  answers: number;
  /** Answers the score is computed over (the last WINDOW of them). */
  windowSize: number;
  /** Score over that window, or null with no answers. */
  score: number | null;
  minAnswers: number;
  minScore: number;
  ready: boolean;
  /** Human-readable explanation using the real numbers. */
  explanation: string;
}

/** Explainable progress toward the level-up nudge, available before it triggers. */
export function levelProgress(attempts: Attempt[], level: Level, since: number): LevelProgress {
  const next = LEVELS[LEVELS.indexOf(level) + 1] ?? null;
  const mine = currentAttempts(attempts, since);
  const windowSize = Math.min(mine.length, WINDOW);
  const score = averageScore(mine);
  const ready = !!next && mine.length >= LEVEL_UP_MIN_ANSWERS && score !== null && score >= LEVEL_UP_MIN_SCORE;
  let explanation: string;
  if (!next) explanation = `You're at the top level, ${level}. Keep practising to stay sharp.`;
  else if (score === null) explanation = `Answer ${LEVEL_UP_MIN_ANSWERS} ${level} questions to see if you're ready for ${next}.`;
  else if (ready) explanation = `${score}% across your last ${windowSize} ${level} answers, ready to try ${next}.`;
  else if (mine.length < LEVEL_UP_MIN_ANSWERS) {
    const left = LEVEL_UP_MIN_ANSWERS - mine.length;
    explanation = `${score}% so far across ${mine.length} ${level} answer${mine.length === 1 ? '' : 's'}. ${left} more to go before we check for ${next}.`;
  } else explanation = `${score}% across your last ${windowSize} ${level} answers. Reach ${LEVEL_UP_MIN_SCORE}% to try ${next}.`;
  return { next, answers: mine.length, windowSize, score, minAnswers: LEVEL_UP_MIN_ANSWERS, minScore: LEVEL_UP_MIN_SCORE, ready, explanation };
}

/** Suggest levelling up after >=10 answers at this level averaging >=85%. */
export function levelUpNudge(attempts: Attempt[], level: Level, since: number): LevelUpNudge | null {
  const p = levelProgress(attempts, level, since);
  return p.ready && p.next && p.score !== null ? { next: p.next, avg: p.score } : null;
}

export interface RecentWin { id: string; es: string; en: string; at: number }

/**
 * Most recent phrases the learner got right either for the first time or after
 * earlier misses. Only concepts with a vocab entry (es/en pair) are returned.
 */
export function recentlyUnderstood(attempts: Attempt[], limit = 3): RecentWin[] {
  const ordered = [...attempts].sort((a, b) => a.at - b.at);
  const seen = new Set<string>();
  const missed = new Set<string>();
  const wins = new Map<string, number>();
  for (const a of ordered) {
    for (const c of a.concepts) {
      if (a.correct) {
        if (!seen.has(c) || missed.has(c)) wins.set(c, a.at);
        missed.delete(c);
      } else missed.add(c);
      seen.add(c);
    }
  }
  const out: RecentWin[] = [];
  for (const [id, at] of [...wins.entries()].sort((a, b) => b[1] - a[1])) {
    const v = vocabById(id);
    if (v) out.push({ id, es: v.es, en: v.en, at });
    if (out.length >= limit) break;
  }
  return out;
}
