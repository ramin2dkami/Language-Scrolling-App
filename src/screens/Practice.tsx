import React, { useMemo } from 'react';
import { Pressable, ScrollView } from 'react-native';
import { colors, font } from '../theme';
import { VOCAB } from '../content/vocab';
import { shuffle } from '../lib/util';
import { PostCard } from '../components/posts';
import { Txt } from '../components/ui';
import { ReviewPost } from '../types';
import { SavedPhrase } from '../state/types';

export function Practice({ phrase, onBack, onGuestGate }: { phrase: SavedPhrase; onBack: () => void; onGuestGate: () => void }) {
  const post = useMemo<ReviewPost>(() => {
    const known = VOCAB.find((v) => v.es === phrase.es);
    const wrong = shuffle(VOCAB.filter((v) => v.en !== phrase.en)).slice(0, 2).map((v) => v.en);
    const options = shuffle([phrase.en, ...wrong]);
    return {
      id: `practice-${phrase.id}-${Date.now()}`, type: 'review', level: known?.level ?? 'A1', topic: known?.topic ?? 'basics',
      concepts: [known?.id ?? `phrase:${phrase.es}`],
      scene: { bg: '#7FD6B2', chars: ['🎧', '👂'] },
      audio: phrase.es.replace('…', ''),
      question: 'Listen again. What does it mean?', options, answer: options.indexOf(phrase.en),
      explanation: `"${phrase.es}" means "${phrase.en}".`, phrase: { es: phrase.es, en: phrase.en },
    };
  }, [phrase]);
  return (
    <ScrollView contentContainerStyle={{ padding: 14 }}>
      <Pressable onPress={onBack} accessibilityRole="button"><Txt style={{ color: colors.blue, fontFamily: font.bold, marginLeft: 4 }}>‹ Saved phrases</Txt></Pressable>
      <Txt style={{ fontFamily: font.black, fontSize: 32, margin: 6, marginBottom: 12 }}>Listen again</Txt>
      <PostCard post={post} onGuestGate={onGuestGate} />
    </ScrollView>
  );
}
