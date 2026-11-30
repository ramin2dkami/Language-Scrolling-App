import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { colors, font } from '../theme';
import { PreferencesForm } from './Preferences';
import { Card, PillButton, Txt } from '../components/ui';
import { useStore } from '../state/store';

/** Every configuration option lives here: feed preferences, account actions and data. */
export function Settings({ onAuth }: { onAuth: () => void }) {
  const store = useStore();
  const [saved, setSaved] = React.useState(false);
  return (
    <ScrollView contentContainerStyle={{ padding: 14 }}>
      <Txt style={s.h1}>Settings</Txt>
      <Card>
        <Txt style={s.h2}>Feed preferences</Txt>
        <Txt style={{ color: colors.muted, marginBottom: 8 }}>Choose your Spanish, your level and what you like to see.</Txt>
        <PreferencesForm embedded onDone={() => setSaved(true)} />
        {saved && <Txt style={{ color: colors.green, fontFamily: font.bold, marginTop: 8 }}>✓ Saved. Your feed will update.</Txt>}
      </Card>
      <Card>
        <Txt style={s.h2}>Account</Txt>
        {store.user ? (
          <>
            <Txt>Signed in as {store.user.email}</Txt>
            <PillButton label="Sign out" onPress={store.signOut} style={{ marginTop: 12, alignSelf: 'flex-start', paddingVertical: 8 }} textStyle={{ fontSize: 16 }} />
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
        <PillButton label="Reset everything" onPress={store.resetAll} style={{ marginTop: 12, alignSelf: 'flex-start', borderColor: colors.red, paddingVertical: 8 }} textStyle={{ fontSize: 16, color: colors.red }} />
      </Card>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  h1: { fontFamily: font.black, fontSize: 30, marginBottom: 12, marginTop: 4, paddingHorizontal: 4 },
  h2: { fontFamily: font.black, fontSize: 20, marginBottom: 6 },
});
