import * as Speech from 'expo-speech';
import { Variety } from '../types';

let current: string | null = null;

export function speak(text: string, variety: Variety, onDone?: () => void) {
  Speech.stop();
  current = text;
  const done = () => {
    if (current === text) current = null;
    onDone?.();
  };
  try {
    Speech.speak(text, {
      language: variety === 'spain' ? 'es-ES' : 'es-MX',
      rate: 0.9,
      onDone: done,
      onStopped: done,
      onError: done,
    });
  } catch {
    done();
  }
}

export function stopSpeaking() {
  Speech.stop();
}
