import * as Speech from 'expo-speech';
import { createAudioPlayer, AudioPlayer } from 'expo-audio';
import { Variety } from '../types';
import { CLIPS, ClipKey } from './clips';

let player: AudioPlayer | null = null;
let sub: { remove: () => void } | null = null;
let clipDone: (() => void) | null = null;

function stopClip() {
  try { sub?.remove(); player?.pause(); player?.remove(); } catch {}
  sub = null;
  player = null;
  const d = clipDone;
  clipDone = null;
  d?.(); // tell the previous play button it was stopped
}

/** Play the pre-generated neural clip if we have one. Returns false if not. */
function playClip(text: string, variety: Variety, done: () => void, gender: 'f' | 'm' = 'f'): boolean {
  const t = text.trim();
  const other: Variety = variety === 'spain' ? 'mexico' : 'spain';
  // Prefer the requested voice, then the same variety's other voice, then the other variety.
  const src =
    (gender === 'm' ? CLIPS[`${variety}-m` as ClipKey]?.[t] : undefined) ??
    CLIPS[variety]?.[t] ??
    (gender === 'm' ? CLIPS[`${other}-m` as ClipKey]?.[t] : undefined) ??
    CLIPS[other]?.[t];
  if (!src) return false;
  try {
    stopClip();
    const p = createAudioPlayer(src);
    player = p;
    clipDone = done;
    sub = p.addListener('playbackStatusUpdate', (st: any) => { if (st?.didJustFinish && player === p) { clipDone = null; stopClip(); done(); } });
    p.play();
    return true;
  } catch {
    stopClip();
    return false;
  }
}

let current: string | null = null;
const picked: Partial<Record<Variety, string | null>> = {};

/**
 * Score a voice. Neural / "natural" / enhanced / premium voices sound far less
 * robotic than the default system voice, so prefer them, and prefer the exact
 * regional variety the learner chose (Mexico vs Spain).
 */
function score(v: Speech.Voice, variety: Variety): number {
  const lang = (v.language || '').replace('_', '-').toLowerCase();
  if (!lang.startsWith('es')) return -1;
  const target = variety === 'spain' ? 'es-es' : 'es-mx';
  let s = 0;
  if (lang === target) s += 100;
  else if (variety === 'mexico' && /^es-(us|419|ar|co|cl|pe|ve)/.test(lang)) s += 40;
  else if (variety === 'spain' && lang === 'es') s += 20;
  else s += 5; // other Spanish: better than nothing, but wrong accent
  const name = (v.name || '').toLowerCase();
  const id = (v.identifier || '').toLowerCase();
  const hay = `${name} ${id}`;
  if (/neural|natural|online/.test(hay)) s += 60; // Edge/Windows neural voices
  if (v.quality === Speech.VoiceQuality.Enhanced || /premium|enhanced|siri/.test(hay)) s += 50;
  if (/google/.test(hay)) s += 30; // Chrome's network voices are good
  if (/compact/.test(hay)) s -= 20;
  if (/espeak|robot|fred|zarvox|trinoids|whisper|bubbles|bad news|bells|organ|cellos|albert|junior|ralph|kathy|superstar/.test(hay)) s -= 80;
  return s;
}

async function bestVoice(variety: Variety): Promise<string | null> {
  if (picked[variety] !== undefined) return picked[variety] ?? null;
  try {
    let voices = await Speech.getAvailableVoicesAsync();
    if (!voices.length) {
      // Browsers load voices lazily; give them a moment.
      await new Promise((r) => setTimeout(r, 400));
      voices = await Speech.getAvailableVoicesAsync();
    }
    if (!voices.length) return null; // don't cache: try again next time
    const ranked = voices
      .map((v) => ({ v, s: score(v, variety) }))
      .filter((x) => x.s >= 0)
      .sort((a, b) => b.s - a.s);
    picked[variety] = ranked[0]?.v.identifier ?? null;
  } catch {
    picked[variety] = null;
  }
  return picked[variety] ?? null;
}

export async function speak(text: string, variety: Variety, onDone?: () => void, gender: 'f' | 'm' = 'f') {
  Speech.stop();
  stopClip();
  current = text;
  const done = () => {
    if (current === text) current = null;
    onDone?.();
  };
  if (playClip(text, variety, done, gender)) return;
  try {
    const voice = await bestVoice(variety);
    if (current !== text) return done();
    Speech.speak(text, {
      language: variety === 'spain' ? 'es-ES' : 'es-MX',
      ...(voice ? { voice } : {}),
      rate: 0.95,
      pitch: 1.0,
      onDone: done,
      onStopped: done,
      onError: done,
    });
  } catch {
    done();
  }
}

export function stopSpeaking() {
  current = null;
  Speech.stop();
  stopClip();
}
