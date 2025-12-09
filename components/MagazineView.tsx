import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { BookOpen, Newspaper, ArrowRight, Download, Share2, Navigation, Info, LandPlot } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export const MagazineView: React.FC = () => {
  const places = [
    { 
        id: 1, 
        title: 'Göbeklitepe', 
        subtitle: 'Tarihin Sıfır Noktası', 
        desc: '12.000 yıllık geçmişiyle dünyanın bilinen en eski tapınak merkezi.',
        image: 'https://picsum.photos/600/400?random=50', 
        dist: '18 km'
    },
    { 
        id: 2, 
        title: 'Balıklıgöl', 
        subtitle: 'Efsanelerin Şehri', 
        desc: 'Hz. İbrahim\'in ateşe atıldığı yer olarak bilinen turistik mekan.',
        image: 'https://picsum.photos/600/400?random=51',
        dist: 'Merkez'
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
            <Text style={styles.title}>Şehri Keşfet</Text>
            <Text style={styles.subtitle}>Tarih, Kültür ve Dergiler</Text>
        </View>
      </View>

      {/* Historical Places */}
      <View style={styles.section}>
         <View style={styles.sectionHeader}>
            <LandPlot size={20} color="#f43f5e" />
            <Text style={styles.sectionTitle}>Tarihi Mirasımız</Text>
         </View>
         
         <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.placesScroll}>
             {places.map((place) => (
                 <TouchableOpacity key={place.id} style={styles.placeCard}>
                    <View style={styles.placeImageContainer}>
                        <Image source={{ uri: place.image }} style={styles.placeImage} />
                        <View style={styles.distBadge}>
                            <Navigation size={10} color="white" />
                            <Text style={styles.distText}>{place.dist}</Text>
                        </View>
                         <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} style={styles.placeOverlay} />
                         <Text style={styles.placeTitle}>{place.title}</Text>
                    </View>
                    <View style={styles.placeContent}>
                        <Text style={styles.placeSubtitle}>{place.subtitle}</Text>
                        <Text style={styles.placeDesc} numberOfLines={3}>{place.desc}</Text>
                        <View style={styles.detailButton}>
                            <Info size={14} color="#4b5563" />
                            <Text style={styles.detailButtonText}>Detaylar</Text>
                        </View>
                    </View>
                 </TouchableOpacity>
             ))}
         </ScrollView>
      </View>
      
      <View style={styles.divider} />

      {/* Hero Magazine */}
      <View style={styles.sectionHeader}>
        <BookOpen size={20} color="#f59e0b" />
        <Text style={styles.sectionTitle}>E-Dergiler</Text>
      </View>

      <TouchableOpacity style={styles.heroMagazine}>
        <Image source={{ uri: 'https://picsum.photos/600/800?grayscale' }} style={styles.heroImage} />
        <LinearGradient colors={['transparent', 'rgba(17,24,39,0.95)']} style={styles.heroOverlay}>
             <View style={styles.heroIssueBadge}>
                <Text style={styles.heroIssueText}>EKİM SAYISI • SAYI 63</Text>
             </View>
             <Text style={styles.heroTitle}>Göbeklitepe'nin Gizemi</Text>
             
             <View style={styles.heroActions}>
                <View style={styles.readButton}>
                    <Text style={styles.readButtonText}>Okumaya Başla</Text>
                    <ArrowRight size={18} color="#111827" />
                </View>
                <View style={styles.shareButton}>
                    <Share2 size={20} color="white" />
                </View>
             </View>
        </LinearGradient>
      </TouchableOpacity>

      {/* Bulletins List */}
      <View style={styles.section}>
        <View style={[styles.sectionHeader, { justifyContent: 'space-between' }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Newspaper size={20} color="#f59e0b" />
                <Text style={styles.sectionTitle}>E-Bültenler</Text>
            </View>
            <Text style={styles.viewAll}>Tümü</Text>
        </View>
        
        <View style={styles.bulletinList}>
          <TouchableOpacity style={styles.bulletinItem}>
              <View style={styles.bulletinLeft}>
                <View style={styles.issueBox}>
                  <Text style={styles.issueLabel}>SAYI</Text>
                  <Text style={styles.issueNumber}>42</Text>
                </View>
                <View>
                  <Text style={styles.bulletinTitle}>Büyükşehir Kültür</Text>
                  <View style={styles.statusRow}>
                      <View style={styles.newDot} />
                      <Text style={styles.statusLabel}>Yeni Çıktı</Text>
                  </View>
                </View>
              </View>
              <View style={styles.downloadButton}>
                <Download size={20} color="#9ca3af" />
              </View>
          </TouchableOpacity>
        </View>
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
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  placesScroll: {
    marginLeft: -24,
    paddingLeft: 24,
  },
  placeCard: {
    width: 280,
    backgroundColor: 'white',
    borderRadius: 24,
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    marginBottom: 10, // Shadow space
  },
  placeImageContainer: {
    height: 160,
    borderRadius: 20,
    overflow: 'hidden',
    margin: 12,
    position: 'relative',
  },
  placeImage: {
    width: '100%',
    height: '100%',
  },
  placeOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
  },
  distBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.5)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  distText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  placeTitle: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    color: 'white',
    fontSize: 18,
    fontWeight: '900',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  placeContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  placeSubtitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#6366f1',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  placeDesc: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 16,
    lineHeight: 18,
  },
  detailButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9fafb',
    padding: 10,
    borderRadius: 12,
    gap: 8,
  },
  detailButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4b5563',
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 24,
  },
  heroMagazine: {
    height: 400,
    borderRadius: 32,
    overflow: 'hidden',
    marginBottom: 32,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    left: 0, right: 0, bottom: 0, top: 0,
    justifyContent: 'flex-end',
    padding: 24,
  },
  heroIssueBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  heroIssueText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  heroTitle: {
    color: 'white',
    fontSize: 32,
    fontWeight: '900',
    marginBottom: 24,
  },
  heroActions: {
    flexDirection: 'row',
    gap: 12,
  },
  readButton: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  readButtonText: {
    color: '#111827',
    fontWeight: 'bold',
  },
  shareButton: {
    width: 56,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  viewAll: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  bulletinList: {
    gap: 16,
  },
  bulletinItem: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f3f4f6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  bulletinLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  issueBox: {
    width: 56,
    height: 56,
    backgroundColor: '#eef2ff',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e0e7ff',
  },
  issueLabel: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  issueNumber: {
    fontSize: 20,
    fontWeight: '900',
    color: '#6366f1',
  },
  bulletinTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  newDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#22c55e',
  },
  statusLabel: {
    fontSize: 12,
    color: '#9ca3af',
  },
  downloadButton: {
    padding: 12,
    backgroundColor: '#f9fafb',
    borderRadius: 20,
  },
});