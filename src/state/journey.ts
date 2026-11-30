import { Attempt, SavedPhrase } from './types';

export interface PhraseJourney {
  savedAt: number;
  tested: number;
  /** Result of the most recent matching attempt, or null if never tested. */
  latest: 'correct' | 'missed' | null;
  /** True when the last 2 matching attempts were both correct. */
  mastered: boolean;
}

/**
 * Derive a saved phrase's journey from the attempts log. An attempt counts when
 * its concepts include the phrase's concept id (optional `conceptId`, else the
 * phrase id) or its postId matches the phrase's source post.
 */
export function phraseJourney(
  phrase: SavedPhrase & { conceptId?: string },
  attempts: Attempt[],
): PhraseJourney {
  const conceptId = phrase.conceptId ?? phrase.id;
  const matching = attempts
    .filter((a) => (phrase.postId != null && a.postId === phrase.postId) || a.concepts.includes(conceptId))
    .sort((a, b) => a.at - b.at);
  const last = matching[matching.length - 1];
  const lastTwo = matching.slice(-2);
  return {
    savedAt: phrase.savedAt,
    tested: matching.length,
    latest: last ? (last.correct ? 'correct' : 'missed') : null,
    mastered: lastTwo.length === 2 && lastTwo.every((a) => a.correct),
  };
}

export function formatJourneyDate(ts: number): string {
  return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}
