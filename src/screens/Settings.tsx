import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { colors, font } from '../theme';
import { Preferences } from './Preferences';
import { Back, Card, PillButton, Txt } from '../components/ui';
import { useStore } from '../state/store';

export function Settings({ onDone }: { onDone: () => void }) {
  const store = useStore();
  const [section, setSection] = React.useState<'main' | 'feed'>('main');
  if (section === 'feed') {
    return (
      <View style={{ flex: 1 }}>
        <Pressable onPress={() => setSection('main')} accessibilityRole="button" style={{ padding: 14, paddingBottom: 0 }}>
          <Back label="Settings" />
        </Pressable>
        <Preferences onDone={() => setSection('main')} />
      </View>
    );
  }
  return (
    <ScrollView style={{ backgroundColor: colors.ground }} contentContainerStyle={{ padding: 14 }}>
      <Pressable onPress={onDone} accessibilityRole="button"><Back label="Profile" /></Pressable>
      <Txt style={s.h1}>Settings</Txt>
      <Card>
        <Txt style={s.h2}>Feed</Txt>
        <Txt style={{ fontFamily: font.bold }}>{store.variety === 'mexico' ? '🇲🇽 Mexico' : '🇪🇸 Spain'} · Level {store.level}</Txt>
        <Txt style={{ color: colors.muted, marginTop: 2 }}>Topics: {store.topics.length ? store.topics.join(', ') : 'none'}</Txt>
        <PillButton label="Change variety, level & topics" onPress={() => setSection('feed')} style={{ marginTop: 14 }} textStyle={{ fontSize: 16 }} />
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
        <PillButton label="Reset everything" onPress={store.resetAll} style={{ marginTop: 12, alignSelf: 'flex-start', borderColor: colors.red, minHeight: 44, paddingVertical: 8 }} textStyle={{ fontSize: 16, color: colors.red }} />
      </Card>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  h1: { fontFamily: font.black, fontSize: 34, lineHeight: 38, letterSpacing: -0.8, margin: 2, marginBottom: 14 },
  h2: { fontFamily: font.black, fontSize: 21, lineHeight: 26, marginBottom: 8, letterSpacing: -0.2 },
});
