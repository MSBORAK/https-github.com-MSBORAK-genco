import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal, Image, StyleSheet, Dimensions } from 'react-native';
import { ArrowLeft, Trophy, QrCode, Clock, Coffee, Bus, ArrowUpRight, ArrowDownLeft, Gift } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { View as ViewType } from '../types';

interface RewardsViewProps {
  setView: (view: ViewType) => void;
  points: number;
}

const { width } = Dimensions.get('window');

export const RewardsView: React.FC<RewardsViewProps> = ({ setView, points }) => {
  const [showQr, setShowQr] = useState(false);
  const nextLevel = 2000;
  const progress = (points / nextLevel) * 100;

  const history = [
    { id: 1, title: 'Kütüphane Girişi', date: 'Bugün, 14:30', amount: '+50', type: 'earn', icon: Trophy },
    { id: 2, title: 'Mırra Kahve', date: 'Dün, 16:00', amount: '-250', type: 'spend', icon: Coffee },
    { id: 3, title: 'Anket Katılımı', date: '20 Ekim', amount: '+25', type: 'earn', icon: Gift },
    { id: 4, title: 'Haftalık Abonman', date: '18 Ekim', amount: '-1000', type: 'spend', icon: Bus },
  ];

  return (
    <View style={styles.container}>
      {/* Header / Wallet Card */}
      <View style={styles.headerContainer}>
        <LinearGradient
            colors={['#111827', '#1f2937']}
            style={styles.headerGradient}
        >
            <View style={styles.topBar}>
                <TouchableOpacity onPress={() => setView(ViewType.HOME)} style={styles.backButton}>
                    <ArrowLeft size={20} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Cüzdanım</Text>
                <View style={{width: 36}} />
            </View>

            <View style={styles.balanceContainer}>
                <Text style={styles.balanceLabel}>BAKİYE</Text>
                <Text style={styles.balanceText}>
                    {points} <Text style={styles.pointsSuffix}>P</Text>
                </Text>

                <TouchableOpacity 
                    onPress={() => setShowQr(true)}
                    style={styles.qrButton}
                >
                    <QrCode size={18} color="white" />
                    <Text style={styles.qrButtonText}>QR ile Öde / Kazan</Text>
                </TouchableOpacity>
            </View>
        </LinearGradient>
      </View>

      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
         {/* Level Progress */}
         <View style={styles.statsCard}>
            <View style={styles.progressInfo}>
                <View style={styles.progressLabels}>
                    <Text style={styles.currentLevel}>Mevcut: Urfa Kaşifi</Text>
                    <Text style={styles.targetLevel}>Hedef: %{Math.round(progress)}</Text>
                </View>
                <View style={styles.progressBarBg}>
                    <LinearGradient
                        colors={['#6366f1', '#a855f7']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={[styles.progressBarFill, { width: `${progress}%` }]}
                    />
                </View>
            </View>
            <View style={styles.trophyIcon}>
                <Trophy size={24} color="#f59e0b" />
            </View>
         </View>

         {/* History */}
         <View style={styles.section}>
            <View style={styles.sectionHeader}>
                <Clock size={18} color="#9ca3af" />
                <Text style={styles.sectionTitle}>Hesap Hareketleri</Text>
            </View>
            
            <View style={styles.historyList}>
                {history.map((item) => (
                    <View key={item.id} style={styles.historyItem}>
                        <View style={styles.historyLeft}>
                            <View style={[styles.historyIconBox, item.type === 'earn' ? styles.earnBg : styles.spendBg]}>
                                <item.icon size={18} color={item.type === 'earn' ? '#16a34a' : '#ef4444'} />
                            </View>
                            <View>
                                <Text style={styles.historyTitle}>{item.title}</Text>
                                <Text style={styles.historyDate}>{item.date}</Text>
                            </View>
                        </View>
                        <View style={styles.historyAmountContainer}>
                             {item.type === 'earn' 
                                ? <ArrowDownLeft size={14} color="#16a34a" /> 
                                : <ArrowUpRight size={14} color="#9ca3af" />
                             }
                             <Text style={[styles.historyAmount, item.type === 'earn' ? styles.earnText : styles.spendText]}>
                                {item.amount}
                             </Text>
                        </View>
                    </View>
                ))}
            </View>
         </View>

         {/* Shop */}
         <View style={[styles.section, { paddingBottom: 120 }]}>
            <View style={styles.sectionHeader}>
                <Gift size={18} color="#9ca3af" />
                <Text style={styles.sectionTitle}>Puan Harca</Text>
            </View>
            
            <View style={styles.shopGrid}>
                {[
                    { name: 'Ücretsiz Kahve', cost: 500, icon: Coffee, bg: '#fef3c7', iconColor: '#b45309' },
                    { name: 'Otobüs Bileti', cost: 250, icon: Bus, bg: '#e0e7ff', iconColor: '#4338ca' },
                ].map((item, idx) => (
                    <TouchableOpacity key={idx} style={styles.shopItem}>
                        <View style={styles.costBadge}>
                            <Text style={styles.costText}>{item.cost} P</Text>
                        </View>
                        <View style={[styles.shopIconCircle, { backgroundColor: item.bg }]}>
                            <item.icon size={28} color={item.iconColor} />
                        </View>
                        <Text style={styles.shopItemName}>{item.name}</Text>
                        <Text style={styles.shopItemDesc}>Belediye Tesislerinde</Text>
                    </TouchableOpacity>
                ))}
            </View>
         </View>
      </ScrollView>

      {/* QR Modal */}
      <Modal visible={showQr} transparent animationType="fade">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowQr(false)}>
            <View style={styles.modalContent} onStartShouldSetResponder={() => true}>
                <Text style={styles.modalTitle}>Dijital Kimliğin</Text>
                <Text style={styles.modalSubtitle}>Kasada veya girişte okutabilirsin</Text>
                
                <View style={styles.qrContainer}>
                    <Image 
                        source={{ uri: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=SANLIGENC-${points}` }} 
                        style={styles.qrImage} 
                    />
                </View>

                <View style={styles.codeDisplay}>
                    <QrCode size={20} color="#4f46e5" />
                    <Text style={styles.codeText}>SG-8291-33</Text>
                </View>

                <TouchableOpacity onPress={() => setShowQr(false)} style={styles.closeButton}>
                    <Text style={styles.closeButtonText}>Kapat</Text>
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  headerContainer: {
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    zIndex: 10,
  },
  headerGradient: {
    paddingTop: 20,
    paddingHorizontal: 24,
    paddingBottom: 48,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  backButton: {
    padding: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  balanceContainer: {
    alignItems: 'center',
  },
  balanceLabel: {
    color: '#9ca3af',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 8,
  },
  balanceText: {
    fontSize: 48,
    fontWeight: '900',
    color: 'white',
    marginBottom: 24,
  },
  pointsSuffix: {
    fontSize: 24,
    color: '#818cf8',
  },
  qrButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  qrButtonText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 8,
  },
  contentContainer: {
    marginTop: -32,
    zIndex: 20,
    paddingHorizontal: 24,
  },
  statsCard: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    marginBottom: 24,
  },
  progressInfo: {
    flex: 1,
    marginRight: 16,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  currentLevel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#6b7280',
  },
  targetLevel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4f46e5',
  },
  progressBarBg: {
    height: 10,
    backgroundColor: '#f3f4f6',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 5,
  },
  trophyIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#fffbeb',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginLeft: 8,
  },
  historyList: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 8,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  historyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  historyIconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  earnBg: { backgroundColor: '#dcfce7' },
  spendBg: { backgroundColor: '#fee2e2' },
  historyTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  historyDate: {
    fontSize: 10,
    color: '#9ca3af',
  },
  historyAmountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  historyAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  earnText: { color: '#16a34a' },
  spendText: { color: '#374151' },
  shopGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  shopItem: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f3f4f6',
    position: 'relative',
    overflow: 'hidden',
  },
  costBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#f9fafb',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderBottomLeftRadius: 16,
  },
  costText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#6b7280',
  },
  shopIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    marginTop: 8,
  },
  shopItemName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
  },
  shopItemDesc: {
    fontSize: 10,
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 32,
    padding: 32,
    width: '100%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 24,
  },
  qrContainer: {
    padding: 16,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderStyle: 'dashed',
    borderRadius: 24,
    marginBottom: 24,
  },
  qrImage: {
    width: 200,
    height: 200,
  },
  codeDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eef2ff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 16,
    marginBottom: 24,
  },
  codeText: {
    fontSize: 18,
    fontFamily: 'monospace',
    fontWeight: 'bold',
    color: '#4f46e5',
    marginLeft: 8,
  },
  closeButton: {
    width: '100%',
    backgroundColor: '#111827',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});