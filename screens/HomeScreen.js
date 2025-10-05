import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>Hello, Sarah</Text>
      <Text style={styles.title}>Welcome back!</Text>
      <Image
        source={require('./../assets/babyart.jpg') }
        style={styles.image}
        resizeMode="cover"
      />
      <Text style={styles.subtitle}>You're on your way to a reward!</Text>
      <Text style={styles.description}>
        You’ve earned <Text style={styles.bold}>100 points</Text> towards your next reward. Keep up the great work!
      </Text>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Request a pickup</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  greeting: { fontSize: 20, textAlign: 'center', marginTop: 60 },
  title: { fontSize: 32, fontWeight: '700', marginVertical: 10 },
  image: { width: '100%', height: 200, borderRadius: 12, marginVertical: 12 },
  subtitle: { fontSize: 18, fontWeight: '600' },
  description: { fontSize: 16, marginVertical: 8, color: '#555' },
  bold: { fontWeight: '700', color: '#2a9d8f' },
  button: {
    backgroundColor: '#2a9d8f',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: { color: 'white', fontSize: 16, fontWeight: '600' },
});
