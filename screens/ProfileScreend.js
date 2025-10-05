import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, SafeAreaView, Switch, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const ProfileScreend = () => {
  const [isEmailEnabled, setIsEmailEnabled] = useState(false);
  const [isPhoneEnabled, setIsPhoneEnabled] = useState(true);
  const [isBrandEnabled, setIsBrandEnabled] = useState(false);
  const [brand, setBrand] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.appName}>NaQQi</Text>
        <Icon name="settings-outline" size={24} color="#333" />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Profile Header */}
        <View style={styles.profileSection}>
          <Image
            source={{ uri: 'https://www.w3schools.com/howto/img_avatar.png' }}
            style={styles.avatar}
          />
          <View style={styles.profileInfo}>
            <Text style={styles.name}>Anis Jalil</Text>
            <Text style={styles.role}>Chauffeur</Text>
            <Text style={styles.location}>Bob Zouar, Alger</Text>
          </View>
          
          <TouchableOpacity style={styles.qrButton}>
            <Text style={styles.qrButtonText}>Scan QR Code</Text>
          </TouchableOpacity>
        </View>

        {/* Zone Information */}
        <View style={styles.zoneContainer}>
          <Text style={styles.zoneText}>Zone : Bab Ezzouar</Text>
        </View>


        {/* Contact Information Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          
          <View style={styles.infoItem}>
            <View style={styles.infoLeft}>
              
              <Text style={styles.infoLabel}>Email</Text>
            </View>
            <Text style={styles.infoValue}>anis.jalil@example.com</Text>
          </View>
          
          <View style={styles.infoItem}>
            <View style={styles.infoLeft}>
              
              <Text style={styles.infoLabel}>Phone</Text>
            </View>
            <Text style={styles.infoValue}>+213 678 901 234</Text>
          </View>
        </View>

        {/* Truck Information Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Truck Information</Text>
          
          <View style={styles.infoItem}>
            <View style={styles.infoLeft}>
             
              <Text style={styles.infoLabel}>Brand</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Enter truck brand"
              value={brand}
              onChangeText={setBrand}
              editable={isBrandEnabled}
              placeholderTextColor="#999"
            />
          </View>
        </View>

        {/* Recent Activity */}
        <Text style={styles.activityTitle}>Recent Activity</Text>
        <View style={styles.activityItem}>
          <View style={styles.iconContainer}>
            <Icon name="cube-outline" size={20} color="#000" />
          </View>
          <View>
            <Text style={styles.activityText}>Collected 5 diapers</Text>
            <Text style={styles.timeText}>10:30 AM</Text>
          </View>
        </View>

        <View style={styles.activityItem}>
          <View style={styles.iconContainer}>
            <Icon name="cube-outline" size={20} color="#000" />
          </View>
          <View>
            <Text style={styles.activityText}>Collected 8 diapers</Text>
            <Text style={styles.timeText}>Yesterday</Text>
          </View>
        </View>
      </ScrollView>

     
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 80,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    marginTop: 30,
  },
  appName: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#1E90FF',
  },
  profileInfo: {
    alignItems: 'center',
    marginBottom: 15,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333',
    textAlign: 'center',
  },
  role: {
    fontSize: 18,
    color: '#555',
    marginBottom: 2,
    textAlign: 'center',
  },
  location: {
    fontSize: 16,
    color: '#777',
    textAlign: 'center',
  },
  qrButton: {
    backgroundColor: '#1E90FF',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 35,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  qrButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  zoneContainer: {
    backgroundColor: '#F0F8FF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  zoneText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E90FF',
  },
  statsContainer: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E90FF',
    marginRight: 10,
    minWidth: 40,
  },
  statLabel: {
    fontSize: 16,
    color: '#555',
  },
  mapButton: {
    backgroundColor: '#1E90FF',
    padding: 15,
    borderRadius: 8,
    marginTop: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 20,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
    color: '#333',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    paddingBottom: 10,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  infoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switch: {
    marginRight: 15,
    transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }],
  },
  infoLabel: {
    fontSize: 18,
    color: '#555',
  },
  infoValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  input: {
    flex: 1,
    height: 40,
    borderColor: '#DDD',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#333',
    marginLeft: 15,
  },
  activityTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    padding: 15,
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
  },
  iconContainer: {
    backgroundColor: '#E0F7FA',
    borderRadius: 10,
    padding: 10,
    marginRight: 15,
  },
  activityText: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 3,
  },
  timeText: {
    fontSize: 14,
    color: '#666',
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
  },
  activeText: {
    color: '#1E90FF',
    fontWeight: 'bold',
  },
});

export default ProfileScreend;