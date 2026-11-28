import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import { colors, font } from '../theme';
import { Post } from '../types';
import { PostCard } from '../components/posts';
import { PillButton, Txt } from '../components/ui';
import { buildFeedPage } from '../feed/buildFeed';
import { useStore } from '../state/store';
import { averageScore, currentAttempts, levelUpNudge, weakConcepts } from '../state/progress';

export function Feed({ onGuestGate }: { onGuestGate: () => void }) {
  const store = useStore();
  const [posts, setPosts] = useState<Post[]>([]);
  const page = useRef(0);
  const loading = useRef(false);
  const [dismissed, setDismissed] = useState(false);
  const attemptsRef = useRef(store.attempts);
  attemptsRef.current = store.attempts;

  const load = useCallback(
    async (reset: boolean) => {
      if (loading.current) return;
      loading.current = true;
      if (reset) page.current = 0;
      const next = await buildFeedPage(
        { level: store.level, topics: store.topics, variety: store.variety, weak: weakConcepts(attemptsRef.current) },
        page.current++,
      );
      setPosts((p) => (reset ? next : [...p, ...next]));
      loading.current = false;
    },
    [store.level, store.topics, store.variety],
  );

  // Rebuild the feed when preferences change.
  useEffect(() => { load(true); }, [load]);

  const nudge = levelUpNudge(store.attempts, store.level, store.levelChangedAt);
  const avg = averageScore(currentAttempts(store.attempts, store.levelChangedAt));

  return (
    <FlatList
      data={posts}
      keyExtractor={(p) => p.id}
      renderItem={({ item }) => <PostCard post={item} onGuestGate={onGuestGate} />}
      contentContainerStyle={s.list}
      onEndReached={() => load(false)}
      onEndReachedThreshold={1.5}
      ListHeaderComponent={
        <View>
          {nudge && !dismissed && (
            <View style={s.nudge}>
              <Txt style={{ fontFamily: font.black, fontSize: 18 }}>🚀 Ready for {nudge.next}?</Txt>
              <Txt style={{ marginTop: 4 }}>You're averaging {nudge.avg}% on comprehension posts at {store.level}. Time to level up!</Txt>
              <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
                <PillButton filled label={`Move up to ${nudge.next}`} onPress={() => store.setLevel(nudge.next)} style={{ paddingVertical: 8 }} textStyle={{ fontSize: 16 }} />
                <PillButton label="Not yet" onPress={() => setDismissed(true)} style={{ paddingVertical: 8 }} textStyle={{ fontSize: 16 }} />
              </View>
            </View>
          )}
          {avg !== null && !nudge && (
            <Txt style={{ color: colors.muted, marginBottom: 10, paddingHorizontal: 4 }}>Comprehension at {store.level}: {avg}% · keep scrolling</Txt>
          )}
        </View>
      }
      ListFooterComponent={<ActivityIndicator color={colors.blue} style={{ marginVertical: 20 }} />}
    />
  );
}

const s = StyleSheet.create({
  list: { padding: 14, paddingBottom: 30 },
  nudge: { backgroundColor: colors.greenSoft, borderRadius: 20, padding: 14, marginBottom: 14 },
});
