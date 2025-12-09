import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Modal, TextInput, Alert, StyleSheet } from 'react-native';
import { Settings, ShieldAlert, X, ShieldCheck, Calendar, GraduationCap } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface ProfileViewProps {
  user: any;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ user }) => {
  const [showVerification, setShowVerification] = useState(false);
  const [tckn, setTckn] = useState('');

  return (
    <ScrollView style={styles.container}>
      {/* Cover */}
      <View style={styles.coverContainer}>
        <Image source={{ uri: 'https://picsum.photos/800/400?grayscale' }} style={styles.coverImage} />
        <LinearGradient colors={['transparent', '#f9fafb']} style={styles.coverGradient} />
      </View>

      <View style={styles.contentContainer}>
        {/* Avatar */}
        <View style={styles.profileHeader}>
             <View style={styles.avatarWrapper}>
                <LinearGradient colors={['#6366f1', '#a855f7']} style={styles.avatarGradient}>
                    <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
                </LinearGradient>
             </View>
             <Text style={styles.nameText}>{user.name}</Text>
             <Text style={styles.uniText}>{user.university}</Text>

             {!user.isVerified && (
                <TouchableOpacity onPress={() => setShowVerification(true)} style={styles.verifyButton}>
                    <View style={styles.verifyIcon}>
                        <ShieldAlert size={20} color="#f97316" />
                    </View>
                    <View style={styles.verifyContent}>
                        <Text style={styles.verifyTitle}>Hesabın Doğrulanmadı</Text>
                        <Text style={styles.verifySubtitle}>İndirimleri kullanmak için tıkla.</Text>
                    </View>
                    <Text style={styles.verifyAction}>Doğrula</Text>
                </TouchableOpacity>
             )}
        </View>

        {/* Info Grid */}
        <View style={styles.gridContainer}>
            <View style={styles.infoCard}>
                <View style={[styles.iconCircle, { backgroundColor: '#eef2ff' }]}>
                    <Calendar size={20} color="#6366f1" />
                </View>
                <Text style={styles.infoLabel}>DOĞUM YILI</Text>
                <Text style={styles.infoValue}>{user.birthYear}</Text>
            </View>
             <View style={styles.infoCard}>
                <View style={[styles.iconCircle, { backgroundColor: '#ecfdf5' }]}>
                    <GraduationCap size={20} color="#10b981" />
                </View>
                <Text style={styles.infoLabel}>STATÜ</Text>
                <Text style={styles.infoValue}>{user.status}</Text>
            </View>
        </View>

        {/* Settings Button */}
        <TouchableOpacity style={styles.settingsButton}>
            <View style={styles.settingsLeft}>
                <View style={styles.settingsIcon}>
                    <Settings size={20} color="#4b5563" />
                </View>
                <Text style={styles.settingsText}>Ayarlar</Text>
            </View>
        </TouchableOpacity>
      </View>

      {/* Verification Modal */}
      <Modal visible={showVerification} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
              <View style={styles.modalContent}>
                  <View style={styles.modalHeader}>
                      <Text style={styles.modalTitle}>Kimlik Doğrulama</Text>
                      <TouchableOpacity onPress={() => setShowVerification(false)}>
                          <X size={24} color="#9ca3af" />
                      </TouchableOpacity>
                  </View>
                  
                  <View style={styles.modalIconContainer}>
                      <View style={styles.shieldIcon}>
                          <ShieldCheck size={32} color="#dc2626" />
                      </View>
                      <Text style={styles.modalDescription}>e-Devlet entegrasyonu ile yaşını doğrula.</Text>
                  </View>

                  <Text style={styles.inputLabel}>TC KİMLİK NO</Text>
                  <TextInput 
                      value={tckn}
                      onChangeText={setTckn}
                      keyboardType="numeric"
                      maxLength={11}
                      style={styles.input}
                      placeholder="___________"
                  />

                  <TouchableOpacity 
                    style={styles.verifySubmitButton}
                    onPress={() => {
                        Alert.alert('Bilgi', 'Simülasyon başarılı!');
                        setShowVerification(false);
                    }}
                  >
                      <Text style={styles.verifySubmitText}>e-Devlet İle Doğrula</Text>
                  </TouchableOpacity>
              </View>
          </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    marginBottom: 96,
  },
  coverContainer: {
    height: 192,
    backgroundColor: '#d1d5db',
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
    opacity: 0.6,
  },
  coverGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  contentContainer: {
    paddingHorizontal: 24,
    marginTop: -64,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarWrapper: {
    width: 128,
    height: 128,
    borderRadius: 24,
    backgroundColor: 'white',
    padding: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.25,
    shadowRadius: 25,
    elevation: 10,
    transform: [{ rotate: '3deg' }],
  },
  avatarGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
  },
  nameText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 16,
  },
  uniText: {
    color: '#6b7280',
    fontWeight: '500',
    fontSize: 12,
  },
  verifyButton: {
    backgroundColor: '#fff7ed',
    borderColor: '#ffedd5',
    borderWidth: 1,
    padding: 12,
    borderRadius: 16,
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  verifyIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#ffedd5',
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  verifyContent: {
    flex: 1,
  },
  verifyTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  verifySubtitle: {
    fontSize: 10,
    color: '#6b7280',
  },
  verifyAction: {
    color: '#f97316',
    fontWeight: 'bold',
    fontSize: 12,
  },
  gridContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  infoCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    alignItems: 'center',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  infoLabel: {
    color: '#9ca3af',
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  infoValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  settingsButton: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  settingsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingsIcon: {
    backgroundColor: '#f3f4f6',
    padding: 8,
    borderRadius: 8,
    marginRight: 12,
  },
  settingsText: {
    fontWeight: '600',
    color: '#374151',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 25 },
    shadowOpacity: 0.25,
    shadowRadius: 50,
    elevation: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  modalIconContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  shieldIcon: {
    width: 64,
    height: 64,
    backgroundColor: '#fef2f2',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  modalDescription: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'center',
  },
  inputLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#9ca3af',
    marginLeft: 4,
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#f9fafb',
    padding: 16,
    borderRadius: 12,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 2,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 16,
  },
  verifySubmitButton: {
    backgroundColor: '#dc2626',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#fecaca',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 5,
  },
  verifySubmitText: {
    color: 'white',
    fontWeight: 'bold',
  },
});