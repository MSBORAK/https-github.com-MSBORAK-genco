import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { View as ViewType } from '../types';
import { MapPin, Sun, QrCode, Bus, Trophy, Cloud } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

interface HomeViewProps {
  setView: (view: ViewType) => void;
  userName: string;
  points?: number;
}

export const HomeView: React.FC<HomeViewProps> = ({ setView, userName, points = 1450 }) => {
  const stories = [
    { id: 1, name: 'Başkan', img: 'https://picsum.photos/100/100?random=10', color: '#6366f1' },
    { id: 2, name: 'Duyurular', img: 'https://picsum.photos/100/100?random=11', color: '#ef4444' },
    { id: 3, name: 'Kültür', img: 'https://picsum.photos/100/100?random=12', color: '#f59e0b' },
    { id: 4, name: 'Ulaşım', img: 'https://picsum.photos/100/100?random=13', color: '#3b82f6' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.heroContainer}>
         <LinearGradient
            colors={['#312e81', '#4f46e5', '#6b21a8']}
            style={styles.heroGradient}
         >
            <View style={styles.header}>
                <View>
                    <View style={styles.locationBadge}>
                        <MapPin size={10} color="white" />
                        <Text style={styles.locationText}>ŞANLIURFA</Text>
                    </View>
                    <Text style={styles.greetingText}>Selam, {userName.split(' ')[0]}! 🤘</Text>
                    
                    <TouchableOpacity 
                      onPress={() => setView(ViewType.REWARDS)}
                      style={styles.pointsButton}
                    >
                        <LinearGradient colors={['#facc15', '#eab308']} style={styles.pointsIcon}>
                            <Trophy size={10} color="white" />
                        </LinearGradient>
                        <Text style={styles.pointsText}>{points} Puan</Text>
                    </TouchableOpacity>
                </View>
                <TouchableOpacity onPress={() => setView(ViewType.PROFILE)}>
                    <View style={styles.avatarContainer}>
                         <Text style={styles.avatarText}>{userName.charAt(0)}</Text>
                    </View>
                </TouchableOpacity>
            </View>

            {/* Stories */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesScroll}>
                {stories.map((story) => (
                    <TouchableOpacity key={story.id} style={styles.storyItem}>
                        <View style={[styles.storyRing, { borderColor: story.color }]}>
                            <Image source={{ uri: story.img }} style={styles.storyImage} />
                        </View>
                        <Text style={styles.storyName}>{story.name}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
         </LinearGradient>
      </View>

      {/* Floating Stats Card */}
      <View style={styles.statsContainer}>
         <View style={styles.statsCard}>
            <TouchableOpacity onPress={() => setView(ViewType.DISCOUNTS)} style={styles.statItemLeft}>
                <View style={[styles.iconCircle, { backgroundColor: '#fff1f2' }]}>
                    <QrCode size={20} color="#f43f5e" />
                </View>
                <View>
                    <Text style={styles.statLabel}>GENÇ KART</Text>
                    <Text style={styles.statValue}>Göster Geç</Text>
                </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setView(ViewType.TRANSPORT)} style={styles.statItemRight}>
                <View style={[styles.iconCircle, { backgroundColor: '#eef2ff' }]}>
                    <Bus size={20} color="#6366f1" />
                </View>
                <View>
                    <Text style={styles.statLabel}>DURAK</Text>
                    <Text style={styles.statValue}>Osmanbey</Text>
                </View>
            </TouchableOpacity>
         </View>
      </View>

      {/* Weather Card */}
      <View style={styles.sectionContainer}>
          <View style={styles.weatherCard}>
             <LinearGradient colors={['#60a5fa', '#2563eb']} style={styles.weatherGradient}>
                <View>
                    <View style={styles.weatherBadge}>
                        <Text style={styles.weatherBadgeText}>HAVA DURUMU</Text>
                    </View>
                    <Text style={styles.tempText}>35°</Text>
                    <Text style={styles.weatherCondition}>Parçalı Bulutlu</Text>
                </View>
                <Sun size={60} color="#fcd34d" />
             </LinearGradient>
          </View>
      </View>

      {/* Featured Slider */}
      <View style={styles.headerContainer}>
          <View>
            <Text style={styles.sectionTitle}>Trendler 🔥</Text>
            <Text style={styles.sectionSubtitle}>Bu hafta neler oluyor?</Text>
          </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sliderContent}>
           <TouchableOpacity onPress={() => setView(ViewType.EVENTS)} style={styles.sliderItem}>
              <View style={styles.sliderImageContainer}>
                  <Image source={{ uri: 'https://picsum.photos/300/400?random=1' }} style={styles.sliderImage} />
                  <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.sliderOverlay}>
                      <Text style={styles.sliderTag}>KONSER</Text>
                      <Text style={styles.sliderTitle}>Sıra Gecesi</Text>
                      <Text style={styles.sliderSubtitle}>Bu Cuma • Konukevi</Text>
                  </LinearGradient>
              </View>
           </TouchableOpacity>
           
           <TouchableOpacity onPress={() => setView(ViewType.MAGAZINE)} style={styles.sliderItem}>
              <View style={styles.sliderImageContainer}>
                  <Image source={{ uri: 'https://picsum.photos/300/400?random=2' }} style={styles.sliderImage} />
                  <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.sliderOverlay}>
                      <Text style={[styles.sliderTag, { color: '#fbbf24' }]}>TARİH</Text>
                      <Text style={styles.sliderTitle}>Göbeklitepe</Text>
                      <Text style={styles.sliderSubtitle}>Keşfetmeye Hazır mısın?</Text>
                  </LinearGradient>
              </View>
           </TouchableOpacity>
      </ScrollView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 90,
  },
  heroContainer: {
    borderBottomLeftRadius: 48,
    borderBottomRightRadius: 48,
    overflow: 'hidden',
    backgroundColor: '#312e81',
    paddingBottom: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  heroGradient: {
    paddingTop: 24,
    paddingHorizontal: 24,
    paddingBottom: 64,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  locationText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  greetingText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  pointsButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.1)',
      paddingRight: 12,
      paddingLeft: 4,
      paddingVertical: 4,
      borderRadius: 20,
      alignSelf: 'flex-start',
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.1)',
  },
  pointsIcon: {
      width: 20,
      height: 20,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 6,
  },
  pointsText: {
      color: 'white',
      fontSize: 12,
      fontWeight: 'bold',
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: 'white',
    backgroundColor: '#f97316',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  storiesScroll: {
    marginBottom: 8,
  },
  storyItem: {
    alignItems: 'center',
    marginRight: 16,
  },
  storyRing: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    padding: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  storyImage: {
    width: '100%',
    height: '100%',
    borderRadius: 9999,
  },
  storyName: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'medium',
    marginTop: 4,
  },
  statsContainer: {
    paddingHorizontal: 24,
    marginTop: -40,
    marginBottom: 32,
  },
  statsCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 8,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  statItemLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRightWidth: 1,
    borderRightColor: '#f3f4f6',
  },
  statItemRight: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    paddingLeft: 16,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  statLabel: {
    fontSize: 10,
    color: '#9ca3af',
    fontWeight: 'bold',
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  sectionContainer: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  weatherCard: {
    borderRadius: 32,
    overflow: 'hidden',
    height: 128,
    shadowColor: '#bfdbfe',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 10,
  },
  weatherGradient: {
    flex: 1,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  weatherBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 8,
  },
  weatherBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  tempText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
  },
  weatherCondition: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 12,
    fontWeight: 'medium',
  },
  headerContainer: {
    paddingHorizontal: 24,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#9ca3af',
  },
  sliderContent: {
    paddingLeft: 24,
    paddingBottom: 24,
  },
  sliderItem: {
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  sliderImageContainer: {
    width: 256,
    height: 320,
    borderRadius: 40,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#e5e7eb',
  },
  sliderImage: {
    width: '100%',
    height: '100%',
  },
  sliderOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    top: 0,
    justifyContent: 'flex-end',
    padding: 24,
  },
  sliderTag: {
    color: '#fb923c',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  sliderTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  sliderSubtitle: {
    color: '#d1d5db',
    fontSize: 12,
  },
});