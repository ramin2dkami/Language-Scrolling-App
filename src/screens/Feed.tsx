import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, font } from '../theme';
import { Post, Topic, TOPICS } from '../types';
import { PostCard } from '../components/posts';
import { PillButton, Txt } from '../components/ui';
import { Icon } from '../components/Icon';
import { buildFeedPage } from '../feed/buildFeed';
import { useStore } from '../state/store';
import { averageScore, currentAttempts, levelUpNudge, weakConcepts } from '../state/progress';

export function Feed({ onGuestGate }: { onGuestGate: () => void }) {
  const store = useStore();
  const [posts, setPosts] = useState<Post[]>([]);
  const page = useRef(0);
  const loading = useRef(false);
  const [dismissed, setDismissed] = useState(false);
  const [focus, setFocus] = useState<Topic | null>(null);
  const attemptsRef = useRef(store.attempts);
  attemptsRef.current = store.attempts;

  const load = useCallback(
    async (reset: boolean) => {
      if (loading.current) return;
      loading.current = true;
      if (reset) page.current = 0;
      const next = await buildFeedPage(
        { level: store.level, topics: store.topics, variety: store.variety, weak: weakConcepts(attemptsRef.current), only: focus ?? undefined },
        page.current++,
      );
      setPosts((p) => (reset ? next : [...p, ...next]));
      loading.current = false;
    },
    [store.level, store.topics, store.variety, focus],
  );

  // Rebuild the feed when preferences change.
  useEffect(() => { load(true); }, [load]);

  const nudge = levelUpNudge(store.attempts, store.level, store.levelChangedAt);
  const avg = averageScore(currentAttempts(store.attempts, store.levelChangedAt));

  return (
    <FlatList
      style={{ backgroundColor: colors.ground }}
      data={posts}
      keyExtractor={(p) => p.id}
      key={focus ?? 'all'}
      renderItem={({ item }) => <PostCard post={item} onGuestGate={onGuestGate} />}
      onEndReached={() => load(false)}
      onEndReachedThreshold={1.5}
      ListHeaderComponent={
        <View>
          <Stories focus={focus} onPick={setFocus} />
          {nudge && !dismissed && (
            <View style={s.nudge}>
              <View style={s.nudgeHead}>
                <Icon name="trophy" size={22} color="#fff" />
                <Txt style={{ fontFamily: font.black, fontSize: 20, color: '#fff' }}>Ready for {nudge.next}?</Txt>
              </View>
              <Txt style={{ marginTop: 4, color: '#fff' }}>You're averaging {nudge.avg}% on comprehension posts at {store.level}. Time to level up!</Txt>
              <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
                <PillButton tone="light" label={`Move up to ${nudge.next}`} onPress={() => store.setLevel(nudge.next)} style={{ minHeight: 44, paddingVertical: 8 }} textStyle={{ fontSize: 16 }} />
                <PillButton label="Not yet" onPress={() => setDismissed(true)} style={{ minHeight: 44, paddingVertical: 8, borderColor: '#fff', backgroundColor: 'transparent' }} textStyle={{ fontSize: 16, color: '#fff' }} />
              </View>
            </View>
          )}
          {avg !== null && !nudge && (
            <Txt style={s.avg}>Comprehension at {store.level}: {avg}%</Txt>
          )}
        </View>
      }
      ListFooterComponent={<ActivityIndicator color={colors.cobalt} style={{ marginVertical: 20 }} />}
    />
  );
}

const STORIES: { id: Topic | null; label: string; emoji: string; tone: string }[] = [
  { id: null, label: 'For you', emoji: '✨', tone: colors.cobalt },
  { id: 'basics', label: 'Basics', emoji: '📘', tone: colors.sky },
  ...TOPICS.map((t, i) => ({ id: t.id as Topic, label: t.label.replace('Everyday life', 'Everyday'), emoji: t.emoji, tone: [colors.tomato, colors.sun, colors.mint, colors.pink][i] })),
];

/** Instagram-style stories row: tap a circle to focus the feed on one topic. */
function Stories({ focus, onPick }: { focus: Topic | null; onPick: (t: Topic | null) => void }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.stories} style={s.storiesWrap}>
      {STORIES.map((st) => {
        const active = focus === st.id;
        return (
          <Pressable key={st.label} onPress={() => onPick(st.id)} accessibilityRole="button" accessibilityState={{ selected: active }} accessibilityLabel={`${st.label} stories`} style={s.story}>
            <View style={[s.storyRing, { borderColor: active ? colors.ink : st.tone }]}>
              <View style={[s.storyInner, { backgroundColor: st.tone }]}><Text style={{ fontSize: 26 }}>{st.emoji}</Text></View>
            </View>
            <Txt style={[s.storyLabel, active && { fontFamily: font.black }]}>{st.label}</Txt>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  storiesWrap: { backgroundColor: colors.paper, borderBottomWidth: 1, borderColor: colors.line, marginBottom: 20, flexGrow: 0 },
  stories: { paddingHorizontal: 12, paddingVertical: 12, gap: 14 },
  story: { alignItems: 'center', width: 70 },
  storyRing: { width: 68, height: 68, borderRadius: 34, borderWidth: 3, alignItems: 'center', justifyContent: 'center' },
  storyInner: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  storyLabel: { fontSize: 12, lineHeight: 16, marginTop: 5, fontFamily: font.bold },
  nudge: { marginHorizontal: 14, marginBottom: 20, backgroundColor: colors.cobalt, borderRadius: 22, padding: 16 },
  nudgeHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  avg: { color: colors.muted, fontSize: 14, paddingHorizontal: 16, paddingBottom: 10, marginTop: -8 },
});
