import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { collection, addDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

export default function CreateRideScreen({ navigation }) {
  const [depart, setDepart] = useState('');
  const [destination, setDestination] = useState('');
  const [heure, setHeure] = useState('');
  const [prix, setPrix] = useState('');
  const [places, setPlaces] = useState('');

  const handlePublish = async () => {
    if (!depart || !destination || !heure || !prix || !places) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }
    try {
      await addDoc(collection(db, 'trajets'), {
        conducteurId: auth.currentUser?.uid || 'anon',
        depart,
        destination,
        heure,
        prix: parseFloat(prix),
        places: parseInt(places, 10),
        createdAt: new Date().toISOString()
      });
      Alert.alert('Succès', 'Trajet publié !');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Erreur', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Publier un nouveau trajet</Text>
      <TextInput style={styles.input} placeholder="Point de départ (ex: Sousse Riadh)" value={depart} onChangeText={setDepart} />
      <TextInput style={styles.input} placeholder="Destination (ex: ISSAT / EPI)" value={destination} onChangeText={setDestination} />
      <TextInput style={styles.input} placeholder="Heure de départ (ex: 08:00)" value={heure} onChangeText={setHeure} />
      <TextInput style={styles.input} placeholder="Prix par place (DT)" value={prix} onChangeText={setPrix} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Nombre de places" value={places} onChangeText={setPlaces} keyboardType="numeric" />

      <TouchableOpacity style={styles.btn} onPress={handlePublish}>
        <Text style={styles.btnText}>Publier le trajet</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#1e3a8a' },
  input: { backgroundColor: '#fff', padding: 14, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#ddd' },
  btn: { backgroundColor: '#1e3a8a', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});