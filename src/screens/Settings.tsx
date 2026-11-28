import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { colors, font } from '../theme';
import { Preferences } from './Preferences';
import { Card, PillButton, Txt } from '../components/ui';
import { useStore } from '../state/store';

export function Settings({ onDone }: { onDone: () => void }) {
  const store = useStore();
  const [section, setSection] = React.useState<'main' | 'feed'>('main');
  if (section === 'feed') {
    return (
      <View style={{ flex: 1 }}>
        <Pressable onPress={() => setSection('main')} accessibilityRole="button" style={{ padding: 14, paddingBottom: 0 }}>
          <Txt style={{ color: colors.blue, fontFamily: font.bold }}>‹ Settings</Txt>
        </Pressable>
        <Preferences onDone={() => setSection('main')} />
      </View>
    );
  }
  return (
    <ScrollView contentContainerStyle={{ padding: 14 }}>
      <Pressable onPress={onDone} accessibilityRole="button"><Txt style={{ color: colors.blue, fontFamily: font.bold, marginLeft: 4 }}>‹ Profile</Txt></Pressable>
      <Txt style={s.h1}>Settings</Txt>
      <Card>
        <Txt style={s.h2}>Feed</Txt>
        <Txt>{store.variety === 'mexico' ? '🇲🇽 Mexico' : '🇪🇸 Spain'} · Level {store.level}</Txt>
        <Txt style={{ color: colors.muted, marginTop: 2 }}>Topics: {store.topics.length ? store.topics.join(', ') : 'none'}</Txt>
        <PillButton label="Change variety, level & topics" onPress={() => setSection('feed')} style={{ marginTop: 12 }} textStyle={{ fontSize: 16 }} />
      </Card>
      <Card>
        <Txt style={s.h2}>Account</Txt>
        {store.user ? (
          <>
            <Txt>{store.user.name || 'Learner'} · {store.user.email}</Txt>
            <PillButton label="Sign out" onPress={store.signOut} style={{ marginTop: 12, alignSelf: 'flex-start', paddingVertical: 8 }} textStyle={{ fontSize: 16 }} />
          </>
        ) : (
          <Txt style={{ color: colors.muted }}>You're browsing as a guest. Create an account from the Profile tab.</Txt>
        )}
      </Card>
      <Card>
        <Txt style={s.h2}>Data</Txt>
        <Txt style={{ color: colors.muted }}>Clears progress, saved phrases and likes on this device.</Txt>
        <PillButton label="Reset everything" onPress={store.resetAll} style={{ marginTop: 12, alignSelf: 'flex-start', borderColor: colors.red, paddingVertical: 8 }} textStyle={{ fontSize: 16, color: colors.red }} />
      </Card>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  h1: { fontFamily: font.black, fontSize: 30, margin: 6, marginBottom: 12 },
  h2: { fontFamily: font.black, fontSize: 20, marginBottom: 6 },
});
