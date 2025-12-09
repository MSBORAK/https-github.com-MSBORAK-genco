import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Search, Bus, Clock } from 'lucide-react-native';

export const TransportView: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
            <Text style={styles.title}>Ulaşım Rehberi</Text>
            <Text style={styles.subtitle}>Otobüsüm nerede?</Text>
        </View>
        <View style={styles.iconContainer}>
            <Bus size={20} color="#4f46e5" />
        </View>
      </View>
      
      {/* Search */}
      <View style={styles.searchContainer}>
          <Search size={20} color="#9ca3af" style={styles.searchIcon} />
          <TextInput 
            placeholder="Hat no veya durak adı ara..." 
            style={styles.searchInput}
            placeholderTextColor="#9ca3af"
          />
      </View>

      {/* Live Buses */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Yaklaşan Otobüsler</Text>
        </View>
        
        {[
            { line: '90', dest: 'Osmanbey Kampüsü', time: '3 dk', status: 'Hızlı', bg: '#faf5ff', text: '#9333ea', border: '#e9d5ff' },
            { line: '63', dest: 'Balıklıgöl - Çarşı', time: '8 dk', status: 'Yoğun', bg: '#ecfdf5', text: '#059669', border: '#a7f3d0' },
            { line: '73', dest: 'Karaköprü', time: '12 dk', status: 'Normal', bg: '#eff6ff', text: '#2563eb', border: '#bfdbfe' },
          ].map((bus, idx) => (
            <TouchableOpacity key={idx} style={styles.card}>
              <View style={styles.cardLeft}>
                <View style={[styles.busLineBadge, { backgroundColor: bus.bg, borderColor: bus.border }]}>
                  <Text style={[styles.busLineText, { color: bus.text }]}>{bus.line}</Text>
                </View>
                <View>
                  <Text style={styles.busDest}>{bus.dest}</Text>
                  <View style={styles.statusContainer}>
                      <Clock size={12} color="#9ca3af" />
                      <Text style={styles.statusText}>Tarife: {bus.status}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.cardRight}>
                <Text style={styles.timeText}>{bus.time}</Text>
                <Text style={styles.remainText}>kaldı</Text>
              </View>
            </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingTop: 24,
    paddingHorizontal: 24,
    paddingBottom: 96,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  subtitle: {
    color: '#9ca3af',
    fontSize: 14,
  },
  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#eef2ff',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    marginBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    color: '#374151',
    fontWeight: '500',
    height: 40,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#f3f4f6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  busLineBadge: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    borderWidth: 1,
  },
  busLineText: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  busDest: {
    fontWeight: 'bold',
    color: '#1f2937',
    fontSize: 14,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  statusText: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
    marginLeft: 4,
  },
  cardRight: {
    alignItems: 'flex-end',
  },
  timeText: {
    fontWeight: 'bold',
    color: '#1f2937',
    fontSize: 18,
  },
  remainText: {
    fontSize: 10,
    color: '#9ca3af',
  },
});