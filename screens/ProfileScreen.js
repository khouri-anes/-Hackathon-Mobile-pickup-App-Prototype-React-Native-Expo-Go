import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const ProfileScreen = () => {
  return (
    <ScrollView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.appName}>NaQQi</Text>
        <Icon name="settings-outline" size={24} />
      </View>

      {/* Profile Section */}
      <View style={styles.profileSection}>
        <Image
          source={{ uri: 'https://www.w3schools.com/howto/img_avatar.png' }} // Replace with actual avatar
          style={styles.avatar}
        />
        <Text style={styles.name}>Ethan Carter</Text>
        <Text style={styles.subText}>customer</Text>

        <TouchableOpacity style={styles.qrButton}>
          <Text style={styles.qrButtonText}>Scan QR Code</Text>
        </TouchableOpacity>
      </View>

      {/* Recent Activity */}
      <Text style={styles.activityTitle}>Recent Activity</Text>
      <View style={styles.activityItem}>
        <View style={styles.iconContainer}>
          <Icon name="cube-outline" size={20} color="#000" />
        </View>
        <View>
          <Text style={styles.activityText}>Requested a pickup for 5 diapers</Text>
          <Text style={styles.timeText}>10:30 AM</Text>
        </View>
      </View>

      <View style={styles.activityItem}>
        <View style={styles.iconContainer}>
          <Icon name="cube-outline" size={20} color="#000" />
        </View>
        <View>
          <Text style={styles.activityText}>Requested a pickup for 8 diapers</Text>
          <Text style={styles.timeText}>Yesterday</Text>
        </View>
      </View>

     
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 60,
  },
  appName: { fontSize: 20, fontWeight: 'bold' },

  profileSection: {
    alignItems: 'center',
    marginVertical: 30,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  name: { fontSize: 18, fontWeight: 'bold', marginTop: 10 },
  subText: { color: '#777', fontSize: 14 },

  qrButton: {
    backgroundColor: 'black',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 30,
    marginTop: 20,
  },
  qrButtonText: { color: 'white', fontWeight: '600' },

  activityTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconContainer: {
    backgroundColor: '#eee',
    borderRadius: 10,
    padding: 10,
    marginRight: 15,
  },
  activityText: { fontSize: 15, fontWeight: '500' },
  timeText: { fontSize: 13, color: '#666' },

  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 40,
    paddingTop: 15,
    borderTopWidth: 1,
    borderColor: '#eee',
  },
});

export default ProfileScreen;
