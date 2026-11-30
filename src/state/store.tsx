import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Level, Phrase, Topic, Variety } from '../types';
import { uid } from '../lib/util';
import { AppState, Attempt, DEFAULT_STATE, GUEST_FREE_ANSWERS } from './types';

const KEY = 'language-scroll/state/v1';

interface Store extends AppState {
  ready: boolean;
  guestLocked: boolean;
  savePreferences: (p: { variety: Variety; level: Level; topics: Topic[] }, completeOnboarding?: boolean) => void;
  setLevel: (l: Level) => void;
  setVariety: (v: Variety) => void;
  recordAttempt: (a: Omit<Attempt, 'at' | 'level'>) => void;
  toggleLike: (postId: string) => void;
  toggleSavePhrase: (p: Phrase, postId?: string) => void;
  isSaved: (es: string) => boolean;
  signIn: (email: string, name: string) => void;
  continueAsGuest: () => void;
  signOut: () => void;
  resetAll: () => void;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [ready, setReady] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) setState({ ...DEFAULT_STATE, ...JSON.parse(raw) });
      })
      .catch(() => {})
      .finally(() => {
        loaded.current = true;
        setReady(true);
      });
  }, []);

  useEffect(() => {
    if (loaded.current) AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
  }, [state]);

  const update = useCallback((fn: (s: AppState) => AppState) => setState(fn), []);

  const value = useMemo<Store>(
    () => ({
      ...state,
      ready,
      guestLocked: !state.user && state.guestAnswers >= GUEST_FREE_ANSWERS,
      savePreferences: (p, completeOnboarding) =>
        update((s) => ({ ...s, ...p, onboarded: completeOnboarding ? true : s.onboarded, levelChangedAt: p.level !== s.level ? Date.now() : s.levelChangedAt })),
      setLevel: (level) => update((s) => ({ ...s, level, levelChangedAt: Date.now() })),
      setVariety: (variety) => update((s) => ({ ...s, variety })),
      recordAttempt: (a) =>
        update((s) => ({
          ...s,
          guestAnswers: s.user ? s.guestAnswers : s.guestAnswers + 1,
          attempts: [...s.attempts, { ...a, level: s.level, at: Date.now() }].slice(-300),
        })),
      toggleLike: (id) =>
        update((s) => ({ ...s, likes: s.likes.includes(id) ? s.likes.filter((x) => x !== id) : [...s.likes, id] })),
      toggleSavePhrase: (p, postId) =>
        update((s) =>
          s.saved.some((x) => x.es === p.es)
            ? { ...s, saved: s.saved.filter((x) => x.es !== p.es) }
            : { ...s, saved: [{ ...p, id: uid(), postId, savedAt: Date.now() }, ...s.saved] },
        ),
      isSaved: (es) => state.saved.some((x) => x.es === es),
      signIn: (email, name) => update((s) => ({ ...s, welcomed: true, user: { email: email.trim().toLowerCase(), name: name.trim() } })),
      continueAsGuest: () => update((s) => ({ ...s, welcomed: true })),
      signOut: () => update((s) => ({ ...s, user: null, welcomed: false })),
      resetAll: () => update(() => DEFAULT_STATE),
    }),
    [state, ready, update],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useStore outside StoreProvider');
  return v;
}
