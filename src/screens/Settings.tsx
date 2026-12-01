import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { colors, font } from '../theme';
import { PreferencesForm } from './Preferences';
import { Card, PillButton, Txt } from '../components/ui';
import { useStore } from '../state/store';

/** Every configuration option lives here: feed preferences (autosaved), account actions and data. */
export function Settings({ onAuth }: { onAuth: () => void }) {
  const store = useStore();
  return (
    <ScrollView style={{ backgroundColor: colors.ground }} contentContainerStyle={{ padding: 14, paddingBottom: 28 }}>
      <Txt style={s.h1} accessibilityRole="header">Settings</Txt>
      <Card>
        <Txt style={s.h2}>Feed preferences</Txt>
        <PreferencesForm embedded onDone={() => {}} />
      </Card>
      <Card>
        <Txt style={s.h2}>Account</Txt>
        {store.user ? (
          <>
            <Txt>Signed in as {store.user.email}</Txt>
            <PillButton label="Sign out" onPress={store.signOut} style={{ marginTop: 12, alignSelf: 'flex-start', minHeight: 44, paddingVertical: 8 }} textStyle={{ fontSize: 16 }} />
          </>
        ) : (
          <>
            <Txt style={{ color: colors.muted }}>You're browsing as a guest. Create an account to keep your progress.</Txt>
            <PillButton filled label="Create free account" onPress={onAuth} style={{ marginTop: 12 }} />
          </>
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
  h1: { fontFamily: font.black, fontSize: 34, lineHeight: 38, letterSpacing: -0.8, marginBottom: 14, marginTop: 4, paddingHorizontal: 2 },
  h2: { fontFamily: font.black, fontSize: 21, lineHeight: 26, marginBottom: 12, letterSpacing: -0.2 },
});
