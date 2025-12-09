import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';
import { TicketPercent, Coffee, Utensils, ShoppingBag, QrCode, MapPin, ShieldCheck, ExternalLink } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface DiscountsViewProps {
    userName?: string;
}

export const DiscountsView: React.FC<DiscountsViewProps> = ({ userName = 'Misafir' }) => {
  const discounts = [
    { id: 1, brand: 'Mırra Kahve Evi', offer: '%20 İndirim', desc: 'Tüm kahve çeşitlerinde', color: ['#d97706', '#9a3412'], icon: Coffee },
    { id: 2, brand: 'Meşhur Ciğerci', offer: 'Ayran İkramı', desc: 'Porsiyon ciğer siparişine', color: ['#dc2626', '#b91c1c'], icon: Utensils },
    { id: 3, brand: 'Piazza AVM Sinema', offer: 'Genç Bileti', desc: 'Hafta içi seanslarda', color: ['#7c3aed', '#4338ca'], icon: ShoppingBag },
    { id: 4, brand: 'Karaköprü Kitap', offer: '3 Al 2 Öde', desc: 'Seçili romanlarda', color: ['#059669', '#0f766e'], icon: ShoppingBag },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
      
      {/* Page Title */}
      <View style={styles.header}>
        <Text style={styles.title}>ŞanlıGenç Kart</Text>
        <Text style={styles.subtitle}>Şehrin anahtarı cebinde!</Text>
      </View>

      {/* DIGITAL CARD */}
      <View style={styles.cardContainer}>
          <LinearGradient
            colors={['#111827', '#1f2937', '#111827']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}
            style={styles.card}
          >
             {/* Holographic Effect Placeholder */}
             <View style={styles.holoEffect} />
             
             {/* Card Content */}
             <View style={styles.cardContent}>
                 <View style={styles.cardTop}>
                    <View style={styles.cardBrand}>
                         <View style={styles.iconBox}>
                            <MapPin color="white" size={20} />
                         </View>
                         <View>
                             <Text style={styles.brandText}>ŞANLI<Text style={styles.brandHighlight}>GENÇ</Text></Text>
                             <View style={styles.tagRow}>
                                <ShieldCheck size={12} color="#34d399" />
                                <Text style={styles.tagText}>16-30 YAŞ</Text>
                             </View>
                         </View>
                    </View>
                    <View style={styles.yearBadge}>
                        <Text style={styles.yearText}>2024</Text>
                    </View>
                 </View>

                 <View style={styles.cardBottom}>
                     <View>
                         <Text style={styles.ownerLabel}>KART SAHİBİ</Text>
                         <Text style={styles.ownerName}>{userName.toUpperCase()}</Text>
                         <Text style={styles.cardNumber}>TR-63-9921</Text>
                     </View>
                     <View style={styles.qrBox}>
                         <QrCode size={48} color="#111827" />
                     </View>
                 </View>
             </View>
          </LinearGradient>
      </View>

      {/* Partner List */}
      <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
             <TicketPercent size={20} color="#6366f1" />
             <Text style={styles.sectionTitle}>Anlaşmalı Mekanlar</Text>
          </View>
          <Text style={styles.offerCount}>4 Fırsat</Text>
      </View>

      <View style={styles.listContainer}>
        {discounts.map((item) => (
          <TouchableOpacity key={item.id} style={styles.discountItem}>
             <LinearGradient colors={item.color as [string, string, ...string[]]} style={styles.itemIconBox}>
                <item.icon size={24} color="white" />
             </LinearGradient>

             <View style={styles.itemContent}>
                 <Text style={styles.itemBrand}>{item.brand}</Text>
                 <Text style={styles.itemOffer}>{item.offer}</Text>
                 <Text style={styles.itemDesc}>{item.desc}</Text>
             </View>

             <View style={styles.actionButton}>
                 <ExternalLink size={18} color="#9ca3af" />
             </View>
          </TouchableOpacity>
        ))}
      </View>
      
      <View style={styles.infoBox}>
          <Text style={styles.infoText}>
              ℹ️ Bu kart sadece <Text style={styles.bold}>16-30 yaş arası</Text> kullanıcılar için geçerlidir.
          </Text>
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
  cardContainer: {
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
    marginBottom: 32,
  },
  card: {
    height: 220,
    borderRadius: 24,
    padding: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  holoEffect: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#6366f1',
    opacity: 0.3,
    transform: [{ scale: 1.5 }],
  },
  cardContent: {
    flex: 1,
    justifyContent: 'space-between',
    zIndex: 10,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardBrand: {
    flexDirection: 'row',
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  brandHighlight: {
    color: '#818cf8',
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  tagText: {
    fontSize: 10,
    color: '#d1d5db',
    fontWeight: 'bold',
  },
  yearBadge: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  yearText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 10,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  ownerLabel: {
    color: '#9ca3af',
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  ownerName: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  cardNumber: {
    color: '#6b7280',
    fontSize: 12,
    marginTop: 4,
    fontFamily: 'monospace',
  },
  qrBox: {
    backgroundColor: 'white',
    padding: 8,
    borderRadius: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  offerCount: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#9ca3af',
  },
  listContainer: {
    gap: 16,
  },
  discountItem: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f3f4f6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  itemIconBox: {
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  itemContent: {
    flex: 1,
  },
  itemBrand: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  itemOffer: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4f46e5',
    marginVertical: 2,
  },
  itemDesc: {
    fontSize: 12,
    color: '#9ca3af',
  },
  actionButton: {
    width: 40,
    height: 40,
    backgroundColor: '#f9fafb',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoBox: {
    marginTop: 24,
    backgroundColor: '#eff6ff',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#dbeafe',
  },
  infoText: {
    fontSize: 12,
    color: '#1e40af',
    textAlign: 'center',
  },
  bold: {
    fontWeight: 'bold',
  },
});