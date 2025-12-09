import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Platform } from 'react-native';
import { Home, Bus, Gift, MessageSquare, User } from 'lucide-react-native';
import { View as ViewType } from '../types';
import { BlurView } from 'expo-blur';

interface NavigationProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems = [
    { view: ViewType.HOME, icon: Home, label: 'Ana Sayfa' },
    { view: ViewType.TRANSPORT, icon: Bus, label: 'Ulaşım' },
    { view: ViewType.REWARDS, icon: Gift, label: 'Ödüller' },
    { view: ViewType.CHAT, icon: MessageSquare, label: 'Asistan' },
    { view: ViewType.PROFILE, icon: User, label: 'Profil' },
  ];

  return (
    <View style={styles.container}>
      {/* Android'de BlurView bazen sorun çıkarabilir, fallback olarak view kullanılır */}
      {Platform.OS === 'ios' ? (
        <BlurView intensity={80} tint="dark" style={styles.blurContainer}>
          <NavBarContent navItems={navItems} currentView={currentView} setView={setView} />
        </BlurView>
      ) : (
        <View style={[styles.blurContainer, styles.androidFallback]}>
           <NavBarContent navItems={navItems} currentView={currentView} setView={setView} />
        </View>
      )}
    </View>
  );
};

const NavBarContent = ({ navItems, currentView, setView }: any) => (
  <View style={styles.navBar}>
    {navItems.map((item: any) => {
      const isActive = currentView === item.view;
      return (
        <TouchableOpacity
          key={item.view}
          onPress={() => setView(item.view)}
          style={styles.navItem}
          activeOpacity={0.7}
        >
          <View style={[
            styles.iconWrapper,
            isActive ? styles.activeIcon : styles.inactiveIcon
          ]}>
            <item.icon 
              size={24} 
              color={isActive ? '#ffffff' : '#9ca3af'} 
              strokeWidth={isActive ? 2.5 : 2} 
            />
          </View>
          
          {isActive && (
            <Text style={styles.label}>
              {item.label}
            </Text>
          )}
        </TouchableOpacity>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
    zIndex: 50,
  },
  blurContainer: {
    borderRadius: 24,
    overflow: 'hidden',
  },
  androidFallback: {
    backgroundColor: '#111827',
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 50,
  },
  iconWrapper: {
    padding: 10,
    borderRadius: 16,
  },
  activeIcon: {
    backgroundColor: '#6366f1',
    transform: [{ translateY: -5 }],
  },
  inactiveIcon: {
    backgroundColor: 'transparent',
  },
  label: {
    fontSize: 10,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 2,
  }
});