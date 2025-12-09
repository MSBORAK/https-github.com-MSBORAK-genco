import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Calendar, MapPin, Clock, Heart } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export const EventsView: React.FC = () => {
  const events = [
    { id: 1, title: 'Gençlik Sıra Gecesi', date: 'Bu Cuma', location: 'Konukevi Bahçesi', image: 'https://picsum.photos/400/500?random=20', category: 'Kültür' },
    { id: 2, title: 'Göbeklitepe Gezisi', date: '21 Ekim', location: 'Göbeklitepe', image: 'https://picsum.photos/400/500?random=21', category: 'Gezi' },
    { id: 3, title: 'Açık Hava Sineması', date: '25 Ekim', location: 'Cumhuriyet Parkı', image: 'https://picsum.photos/400/500?random=22', category: 'Sanat' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
           <Text style={styles.title}>Etkinlikler</Text>
           <Text style={styles.subtitle}>Şehrin ritmini yakala!</Text>
        </View>
        <View style={styles.headerIcon}>
           <Calendar size={20} color="#9ca3af" />
        </View>
      </View>

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
         {['Tümü', 'Sıra Gecesi', 'Gezi', 'Konser', 'Müze', 'Spor'].map((cat, i) => (
             <TouchableOpacity key={i} style={[
                 styles.categoryChip,
                 i === 0 ? styles.activeChip : styles.inactiveChip
             ]}>
                 <Text style={[
                     styles.categoryText,
                     i === 0 ? styles.activeCategoryText : styles.inactiveCategoryText
                 ]}>{cat}</Text>
             </TouchableOpacity>
         ))}
      </ScrollView>

      {/* Events List */}
      <View style={styles.grid}>
        {events.map((event) => (
          <TouchableOpacity key={event.id} style={styles.card} activeOpacity={0.9}>
            <Image source={{ uri: event.image }} style={styles.cardImage} />
            
            <LinearGradient 
                colors={['transparent', 'rgba(0,0,0,0.9)']} 
                style={styles.gradientOverlay} 
            />

            <View style={styles.topBadges}>
                <View style={styles.categoryBadge}>
                    <Text style={styles.categoryBadgeText}>{event.category}</Text>
                </View>
            </View>
            
            <TouchableOpacity style={styles.likeButton}>
                <Heart size={20} color="white" />
            </TouchableOpacity>

            <View style={styles.cardContent}>
              <Text style={styles.eventTitle}>{event.title}</Text>
              
              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <Calendar size={14} color="#f59e0b" />
                  <Text style={styles.metaText}>{event.date}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Clock size={14} color="#f59e0b" />
                  <Text style={styles.metaText}>19:00</Text>
                </View>
              </View>

              <View style={styles.cardFooter}>
                 <View style={styles.locationContainer}>
                    <MapPin size={14} color="#d1d5db" />
                    <Text style={styles.locationText}>{event.location}</Text>
                 </View>
                 <TouchableOpacity style={styles.joinButton}>
                    <Text style={styles.joinButtonText}>Katıl</Text>
                 </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    padding: 24,
    paddingTop: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  subtitle: {
    fontSize: 14,
    color: '#9ca3af',
  },
  headerIcon: {
    width: 40,
    height: 40,
    backgroundColor: 'white',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoriesScroll: {
    marginBottom: 24,
    marginLeft: -24,
    paddingLeft: 24,
  },
  categoryChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
  },
  activeChip: {
    backgroundColor: '#111827',
  },
  inactiveChip: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  activeCategoryText: {
    color: 'white',
  },
  inactiveCategoryText: {
    color: '#6b7280',
  },
  grid: {
    gap: 24,
  },
  card: {
    height: 350,
    borderRadius: 32,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
  },
  topBadges: {
    position: 'absolute',
    top: 16,
    left: 16,
  },
  categoryBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  categoryBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  likeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  cardContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
  },
  eventTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  locationText: {
    color: '#d1d5db',
    fontSize: 12,
  },
  joinButton: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
  },
  joinButtonText: {
    color: '#111827',
    fontWeight: 'bold',
    fontSize: 14,
  },
});