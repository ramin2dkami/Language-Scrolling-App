import { LEVELS, Level } from '../types';
import { Attempt } from './types';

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

/** Suggest levelling up after >=10 answers at this level averaging >=85%. */
export function levelUpNudge(attempts: Attempt[], level: Level, since: number): LevelUpNudge | null {
  const next = LEVELS[LEVELS.indexOf(level) + 1];
  if (!next) return null;
  const mine = currentAttempts(attempts, since);
  if (mine.length < 10) return null;
  const avg = averageScore(mine);
  return avg !== null && avg >= 85 ? { next, avg } : null;
}
