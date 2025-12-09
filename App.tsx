import React, { useState } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { View as ViewType } from './types';
import { Navigation } from './components/Navigation';
import { HomeView } from './components/HomeView';
import { TransportView } from './components/TransportView';
import { ProfileView } from './components/ProfileView';
import { EventsView } from './components/EventsView';
import { DiscountsView } from './components/DiscountsView';
import { MagazineView } from './components/MagazineView';
import { RewardsView } from './components/RewardsView';
import { ChatBot } from './components/ChatBot';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>(ViewType.HOME);
  const [user, setUser] = useState({
    name: 'Mert Yılmaz',
    university: 'Harran Üniversitesi',
    instagram: 'mertyilmaz',
    twitter: 'mertdev',
    birthYear: '2003',
    status: 'Öğrenci',
    isVerified: false,
    points: 1450
  });

  const renderView = () => {
    switch (currentView) {
      case ViewType.HOME:
        return <HomeView setView={setCurrentView} userName={user.name} points={user.points} />;
      case ViewType.TRANSPORT:
        return <TransportView />;
      case ViewType.EVENTS:
        return <EventsView />;
      case ViewType.DISCOUNTS:
        return <DiscountsView userName={user.name} />;
      case ViewType.MAGAZINE:
        return <MagazineView />;
      case ViewType.CHAT:
        return <ChatBot />;
      case ViewType.REWARDS:
        return <RewardsView setView={setCurrentView} points={user.points} />;
      case ViewType.PROFILE:
        return <ProfileView user={user} />;
      default:
        return <HomeView setView={setCurrentView} userName={user.name} points={user.points} />;
    }
  };

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />
        <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
          {renderView()}
          <Navigation currentView={currentView} setView={setCurrentView} />
        </SafeAreaView>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  safeArea: {
    flex: 1,
  },
});