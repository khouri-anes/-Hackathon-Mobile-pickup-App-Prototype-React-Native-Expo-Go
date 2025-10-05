import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const homescreenv = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.appName}>NAQQI</Text>
          <Text style={styles.merchantName}>Supérette El-Amel</Text>
        </View>

        {/* Rewards Card */}
        <View style={styles.rewardsCard}>
          <Text style={styles.rewardsTitle}>Récompenses validées</Text>
          <Text style={styles.rewardsCount}>34</Text>
          <Text style={styles.rewardsSubtitle}>Cette semaine</Text>
          
          <View style={styles.divider} />
          
          <View style={styles.productsSection}>
            <Icon name="gift-outline" size={24} color="#4CAF50" />
            <Text style={styles.productsText}>1.2 produits offerts</Text>
          </View>
          
          <TouchableOpacity style={styles.statsButton}>
            <Text style={styles.statsButtonText}>Voir les stats</Text>
            <Icon name="stats-chart-outline" size={20} color="#1E90FF" style={styles.statsIcon} />
          </TouchableOpacity>
        </View>

        {/* QR Notification */}
        <View style={styles.qrNotification}>
          <View style={styles.qrBadge}>
            <Text style={styles.qrBadgeText}>A</Text>
          </View>
          <Text style={styles.qrNotificationText}>
            Vous avez reçu 5 nouveaux codes QR aujourd'hui
          </Text>
        </View>

        {/* Recent QR Codes Section */}
        <Text style={styles.sectionTitle}>Codes QR récents</Text>
        <View style={styles.qrGrid}>
          {[1, 2, 3, 4, 5].map((item) => (
            <View key={item} style={styles.qrCard}>
              <View style={styles.qrPlaceholder}>
                <Icon name="qr-code-outline" size={40} color="#333" />
              </View>
              <Text style={styles.qrInfo}>Produit: Lait</Text>
              <Text style={styles.qrDate}>10:30 AM</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 80,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E90FF',
    marginBottom: 5,
  },
  merchantName: {
    fontSize: 22,
    fontWeight: '600',
    color: '#333',
  },
  rewardsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 25,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    alignItems: 'center',
  },
  rewardsTitle: {
    fontSize: 18,
    color: '#555',
    marginBottom: 5,
  },
  rewardsCount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#1E90FF',
    marginVertical: 5,
  },
  rewardsSubtitle: {
    fontSize: 16,
    color: '#777',
    marginBottom: 15,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEE',
    width: '100%',
    marginVertical: 15,
  },
  productsSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  productsText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333',
    marginLeft: 10,
  },
  statsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 25,
  },
  statsButtonText: {
    color: '#1E90FF',
    fontSize: 16,
    fontWeight: '600',
  },
  statsIcon: {
    marginLeft: 10,
  },
  qrNotification: {
    backgroundColor: '#E1F5FE',
    borderRadius: 12,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  qrBadge: {
    backgroundColor: '#1E90FF',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  qrBadgeText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  qrNotificationText: {
    flex: 1,
    fontSize: 16,
    color: '#0D47A1',
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  qrGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  qrCard: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  qrPlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  qrInfo: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 3,
    textAlign: 'center',
  },
  qrDate: {
    fontSize: 12,
    color: '#777',
  },
  navContainer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    backgroundColor: '#FFF',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  activeNav: {
    borderTopWidth: 2,
    borderTopColor: '#1E90FF',
  },
  navText: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
    textTransform: 'none',
  },
  activeText: {
    color: '#1E90FF',
    fontWeight: 'bold',
  },
});

export default homescreenv;