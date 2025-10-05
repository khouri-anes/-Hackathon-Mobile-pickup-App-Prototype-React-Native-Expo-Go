import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { Ionicons } from '@expo/vector-icons';

const RewardScreen = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Rewards</Text>

      <Text style={styles.subHeader}>Participation Progress</Text>
      <View style={styles.progressBarBackground}>
        <View style={styles.progressBarFill} />
      </View>
      <Text style={styles.percent}>100% Complete</Text>

      <Text style={styles.scanText}>Scaner le code QR chez le superette</Text>
      <QRCode value="https://example.com/reward" size={150} />

      <Text style={styles.congrats}>
        🎉 Félicitations ! Vous êtes un héros du recyclage !{'\n'}
        100 points = 1 bon cadeau débloqué
      </Text>

      <Text style={styles.pastHeader}>Past Rewards</Text>
      <View style={styles.rewardItem}>
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/4290/4290854.png' }}
          style={styles.rewardImage}
        />
        <View>
          <Text style={styles.rewardTitle}>Shopping Ticket</Text>
          <Text style={styles.rewardDate}>Redeemed on 07/20/2024</Text>
        </View>
      </View>

      
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: 'center', backgroundColor: '#fff', flexGrow: 1 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, marginTop: 60  },
  subHeader: { alignSelf: 'flex-start', fontSize: 16 },
  progressBarBackground: {
    width: '100%',
    height: 10,
    backgroundColor: '#eee',
    borderRadius: 5,
    marginTop: 5,
  },
  progressBarFill: {
    width: '100%',
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 5,
  },
  percent: { alignSelf: 'flex-start', color: 'green', marginTop: 5 },
  scanText: { marginVertical: 20, color: '#007200', fontWeight: 'bold', fontSize: 16 },
  congrats: { color: '#a00', fontWeight: '600', textAlign: 'center', marginTop: 20 },
  pastHeader: { fontSize: 18, fontWeight: 'bold', marginTop: 30, alignSelf: 'flex-start' },
  rewardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    backgroundColor: '#f4f4f4',
    padding: 10,
    borderRadius: 8,
    width: '100%',
  },
  rewardImage: { width: 50, height: 50, marginRight: 15 },
  rewardTitle: { fontSize: 16, fontWeight: 'bold' },
  rewardDate: { fontSize: 14, color: '#666' },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 40,
    borderTopWidth: 1,
    borderColor: '#ccc',
    paddingVertical: 10,
  },
});

export default RewardScreen;
