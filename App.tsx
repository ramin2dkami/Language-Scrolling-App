import React, { useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Nunito_600SemiBold, Nunito_800ExtraBold, Nunito_900Black, useFonts } from '@expo-google-fonts/nunito';
import { StoreProvider, useStore } from './src/state/store';
import { Header, Tab, TabBar } from './src/components/Chrome';
import { Preferences } from './src/screens/Preferences';
import { Feed } from './src/screens/Feed';
import { Saved } from './src/screens/Saved';
import { Practice } from './src/screens/Practice';
import { Profile } from './src/screens/Profile';
import { Auth } from './src/screens/Auth';
import { SavedPhrase } from './src/state/types';
import { colors } from './src/theme';

type Overlay = null | 'prefs' | 'auth' | { practice: SavedPhrase };

function Shell() {
  const store = useStore();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>('feed');
  const [overlay, setOverlay] = useState<Overlay>(null);

  if (!store.ready) return <View style={s.center}><ActivityIndicator color={colors.blue} /></View>;

  const first = !store.onboarded;
  const gate = () => setOverlay('auth');
  let body: React.ReactNode;
  if (first) body = <Preferences first onDone={() => setTab('feed')} />;
  else if (overlay === 'prefs') body = <Preferences onDone={() => setOverlay(null)} />;
  else if (overlay === 'auth') body = <Auth onDone={() => setOverlay(null)} onSkip={() => setOverlay(null)} />;
  else if (overlay && 'practice' in overlay) body = <Practice phrase={overlay.practice} onBack={() => setOverlay(null)} onGuestGate={gate} />;
  else if (tab === 'feed') body = <Feed onGuestGate={gate} />;
  else if (tab === 'saved') body = <Saved onPractice={(p) => setOverlay({ practice: p })} />;
  else body = <Profile onAuth={gate} onPrefs={() => setOverlay('prefs')} />;

  return (
    <View style={[s.screen, { paddingTop: insets.top }]}>
      <Header onOpenPrefs={() => setOverlay('prefs')} />
      <View style={s.sheet}>{body}</View>
      <TabBar tab={tab} onChange={(t) => { setOverlay(null); setTab(t); }} />
      <View style={{ height: insets.bottom, backgroundColor: '#fff' }} />
    </View>
  );
}

export default function App() {
  const [loaded] = useFonts({ Nunito_600SemiBold, Nunito_800ExtraBold, Nunito_900Black });
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <View style={s.page}>
        <View style={s.phone}>
          {loaded ? <StoreProvider><Shell /></StoreProvider> : <View style={s.center}><ActivityIndicator color={colors.blue} /></View>}
        </View>
      </View>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: Platform.OS === 'web' ? colors.page : colors.blue, alignItems: 'center' },
  phone: { flex: 1, width: '100%', maxWidth: 480, backgroundColor: colors.blue, overflow: 'hidden' },
  screen: { flex: 1, backgroundColor: colors.blue },
  sheet: { flex: 1, backgroundColor: colors.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -16, overflow: 'hidden' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface },
});
