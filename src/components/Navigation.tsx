import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Home, Bus, TicketPercent, MessageSquare, User } from 'lucide-react-native';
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
    { view: ViewType.CHAT, icon: MessageSquare, label: 'Asistan' },
    { view: ViewType.DISCOUNTS, icon: TicketPercent, label: 'Fırsatlar' },
    { view: ViewType.PROFILE, icon: User, label: 'Profil' },
  ];

  return (
    <View style={styles.container}>
      <BlurView intensity={90} tint="dark" style={styles.blurView}>
        <View style={styles.navBar}>
          {navItems.map((item) => {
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
                    size={22} 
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
      </BlurView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    zIndex: 50,
  },
  blurView: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 12,
    backgroundColor: 'rgba(17, 24, 39, 0.8)',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 56,
  },
  iconWrapper: {
    padding: 10,
    borderRadius: 12,
  },
  activeIcon: {
    backgroundColor: '#6366f1',
  },
  inactiveIcon: {
    backgroundColor: 'transparent',
  },
  label: {
    fontSize: 9,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 4,
  }
});