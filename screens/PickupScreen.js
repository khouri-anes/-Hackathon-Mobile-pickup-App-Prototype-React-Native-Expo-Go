import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// dummy data – replace with your API/fetch
const TASKS = [
  { id: '1', name: 'Youssra Zekrini', address: 'Cité Caznaf' },
  { id: '2', name: 'Basma Ben Hadil', address: 'Rue Hamza' },
  { id: '3', name: 'Sara Rafiq', address: 'Avenue Oran' },
  { id: '4', name: 'Mohamed Madani', address: 'Place Dounia' },
  { id: '5', name: 'Asma Richs', address: 'Rue d’Istanbul' },
  { id: '6', name: 'Kamel Fass', address: 'Résidence Saheli' },
];

export default function PickupScreen() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    // TODO: replace with real fetch
    setTasks(TASKS);
  }, []);

  const markPicked = (id) => {
    // TODO: send status to server, then:
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, picked: true } : t
      )
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={styles.addressRow}>
          <Ionicons name="location-sharp" size={16} color="#2a9d8f" />
          <Text style={styles.address}>{item.address}</Text>
        </View>
      </View>
      <TouchableOpacity
        style={[
          styles.btn,
          item.picked && styles.btnPicked
        ]}
        onPress={() => !item.picked && markPicked(item.id)}
      >
        <Text style={styles.btnText}>
          {item.picked ? 'Ramassé' : 'Ramasser'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>NAQQI</Text>
      <Text style={styles.subTitle}>Bonjour, Anes Khouri</Text>
      <Text style={styles.sectionTitle}>Tâches du jour</Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7f9f7' },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#2a9d8f',
    textAlign: 'center',
    marginTop: 60,
  },
  subTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#224422',
    textAlign: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#224422',
    marginHorizontal: 20,
    marginBottom: 8,
  },
  list: { paddingHorizontal: 20 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginBottom: 12,
    padding: 16,
    borderRadius: 8,
    elevation: 1,
  },
  info: { flex: 1 },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#113311',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  address: {
    fontSize: 14,
    color: '#446644',
    marginLeft: 6,
  },
  btn: {
    backgroundColor: '#2a9d8f',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
  },
  btnPicked: {
    backgroundColor: '#4f9d4f',
  },
  btnText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});
