import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { BricolageGrotesque_700Bold } from '@expo-google-fonts/bricolage-grotesque';
import { DMSans_400Regular, DMSans_500Medium } from '@expo-google-fonts/dm-sans';
import { useFonts } from 'expo-font';
import { StoreProvider, useStore } from './src/state/store';
import { Header, Tab, TabBar } from './src/components/Chrome';
import { Preferences } from './src/screens/Preferences';
import { Feed } from './src/screens/Feed';
import { Saved } from './src/screens/Saved';
import { Practice } from './src/screens/Practice';
import { Profile } from './src/screens/Profile';
import { Auth } from './src/screens/Auth';
import { Settings } from './src/screens/Settings';
import { SavedPhrase } from './src/state/types';
import { colors } from './src/theme';

type Overlay = null | 'settings' | 'auth' | { practice: SavedPhrase };

function Shell() {
  const store = useStore();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>('feed');
  const [overlay, setOverlay] = useState<Overlay>(null);

  // Signing up from the guest gate: close the sign-up overlay; onboarding shows next.
  useEffect(() => { if (overlay === 'auth' && store.user) setOverlay(null); }, [overlay, store.user]);

  if (!store.ready) return <View style={s.center}><ActivityIndicator color={colors.cobalt} /></View>;

  // 1) Welcome / sign up  2) onboarding right after a new account  3) the app
  const welcome = !store.welcomed;
  const onboarding = !welcome && !!store.user && !store.onboarded;
  const gate = () => setOverlay('auth');

  let body: React.ReactNode;
  if (welcome) body = <Auth full onSkip={store.continueAsGuest} />;
  else if (onboarding) body = <Preferences first onDone={() => { setTab('feed'); setOverlay(null); }} />;
  else if (overlay === 'settings') body = <Settings onDone={() => setOverlay(null)} />;
  else if (overlay === 'auth') body = <Auth onSkip={() => setOverlay(null)} />;
  else if (overlay && 'practice' in overlay) body = <Practice phrase={overlay.practice} onBack={() => setOverlay(null)} onGuestGate={gate} />;
  else if (tab === 'feed') body = <Feed onGuestGate={gate} />;
  else if (tab === 'saved') body = <Saved onPractice={(p) => setOverlay({ practice: p })} />;
  else body = <Profile onAuth={gate} onSettings={() => setOverlay('settings')} />;

  const chrome = !welcome && !onboarding;
  return (
    <View style={[s.screen, { paddingTop: insets.top }, { backgroundColor: onboarding ? colors.paper : colors.cobalt }]}>
      <StatusBar style={onboarding ? 'dark' : 'light'} />
      {chrome && <Header onOpenSettings={() => setOverlay('settings')} />}
      <View style={s.sheet}>{body}</View>
      {chrome && <TabBar tab={tab} onChange={(t) => { setOverlay(null); setTab(t); }} />}
      <View style={{ height: insets.bottom, backgroundColor: welcome ? colors.paper : colors.paper }} />
    </View>
  );
}

export default function App() {
  const [loaded] = useFonts({ BricolageGrotesque_700Bold, DMSans_400Regular, DMSans_500Medium });
  return (
    <SafeAreaProvider>
      <View style={s.page}>
        <View style={s.phone}>
          {loaded ? <StoreProvider><Shell /></StoreProvider> : <View style={s.center}><ActivityIndicator color={colors.cobalt} /></View>}
        </View>
      </View>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: Platform.OS === 'web' ? colors.ground : colors.paper, alignItems: 'center' },
  phone: { flex: 1, width: '100%', maxWidth: 480, backgroundColor: colors.paper, overflow: 'hidden' },
  screen: { flex: 1, backgroundColor: colors.paper },
  sheet: { flex: 1, backgroundColor: colors.paper, overflow: 'hidden' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.paper },
});
