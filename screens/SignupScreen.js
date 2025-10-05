import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function SignupScreen({ navigation }) {
  const [role, setRole] = useState('Vendeur');
  const [form, setForm] = useState({
    firstname: '',
    lastname: '',
    phone: '',
    email: '',
    password: '',
    shopName: '',
    shopType: '',
  });

  const handleChange = (key, value) => setForm({ ...form, [key]: value });
  const handleSubmit = () => {
    // TODO: validation & API call
    // pass the role string as a param into the Main navigator
    navigation.replace('Main', { role });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Vous êtes:</Text>
      <View style={styles.toggle}>
        {['Consommateur', 'Vendeur', 'Chauffeur'].map((r) => (
          <TouchableOpacity
            key={r}
            style={[
              styles.toggleBtn,
              role === r && styles.toggleBtnActive,
            ]}
            onPress={() => setRole(r)}
          >
            <Text
              style={[
                styles.toggleText,
                role === r && styles.toggleTextActive,
              ]}
            >
              {r}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.section}>Informations personnelles</Text>
      <TextInput
        style={styles.input}
        placeholder="Prénom*"
        value={form.firstname}
        onChangeText={(t) => handleChange('firstname', t)}
      />
      <TextInput
        style={styles.input}
        placeholder="Nom de famille*"
        value={form.lastname}
        onChangeText={(t) => handleChange('lastname', t)}
      />
      <TextInput
        style={styles.input}
        placeholder="Numéro de téléphone*"
        keyboardType="phone-pad"
        value={form.phone}
        onChangeText={(t) => handleChange('phone', t)}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        value={form.email}
        onChangeText={(t) => handleChange('email', t)}
      />
      <TextInput
        style={styles.input}
        placeholder="Mot de passe*"
        secureTextEntry
        value={form.password}
        onChangeText={(t) => handleChange('password', t)}
      />

      {role === 'Vendeur' && (
        <>
          <Text style={styles.section}>Informations sur votre commerce</Text>
          <TextInput
            style={styles.input}
            placeholder="Nom du commerce*"
            value={form.shopName}
            onChangeText={(t) => handleChange('shopName', t)}
          />
          <TextInput
            style={styles.input}
            placeholder="Type de commerce*"
            value={form.shopType}
            onChangeText={(t) => handleChange('shopType', t)}
          />
        </>
      )}

      <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
        <Text style={styles.submitText}>Créer mon compte</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { fontSize: 16, fontWeight: '500', marginBottom: 6, marginTop: 20},
  toggle: { flexDirection: 'row', marginBottom: 20 },
  toggleBtn: {
    flex: 1,
    padding: 12,
    backgroundColor: '#eee',
    alignItems: 'center',
    borderRadius: 6,
    marginRight: 4,
  },
  toggleBtnActive: { backgroundColor: '#2a9d8f' },
  toggleText: { color: '#333' },
  toggleTextActive: { color: 'white' },
  section: { marginTop: 16, fontSize: 18, fontWeight: '600' },
  input: {
    backgroundColor: '#fafafa',
    padding: 12,
    borderRadius: 6,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  submitBtn: {
    marginTop: 24,
    backgroundColor: '#2a9d8f',
    padding: 16,
    borderRadius: 6,
    alignItems: 'center',
  },
  submitText: { color: 'white', fontSize: 16, fontWeight: '600' },
});
