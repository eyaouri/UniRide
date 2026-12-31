import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { collection, getDocs, updateDoc, doc, increment } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { auth, db } from '../config/firebase';
import { useTranslation } from 'react-i18next';
import { Asset } from 'expo-asset';
import * as Sharing from 'expo-sharing';

export default function HomeMapScreen({ navigation }) {
  const { t, i18n } = useTranslation();
  const [rides, setRides] = useState([]);

  const fetchRides = async () => {
    const snap = await getDocs(collection(db, 'trajets'));
    setRides(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', fetchRides);
    return unsubscribe;
  }, [navigation]);

  const handleBook = async (ride) => {
    if (ride.places <= 0) {
      Alert.alert('Complet', 'Il n\'y a plus de places disponibles.');
      return;
    }
    try {
      await updateDoc(doc(db, 'trajets', ride.id), { places: increment(-1) });
      Alert.alert('Succès', 'Place réservée avec succès !');
      fetchRides();
    } catch (error) {
      Alert.alert('Erreur', error.message);
    }
  };

  const openManualPDF = async () => {
    try {
      const asset = Asset.fromModule(require('../../assets/manual.pdf'));
      await asset.downloadAsync();
      await Sharing.shareAsync(asset.localUri || asset.uri);
    } catch (error) {
      Alert.alert('Info', 'Ajoutez le fichier assets/manual.pdf pour ouvrir le manuel.');
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 35.8256,
          longitude: 10.6369,
          latitudeDelta: 0.08,
          longitudeDelta: 0.08,
        }}
      >
        <Marker coordinate={{ latitude: 35.8256, longitude: 10.6369 }} title="Campus / Centre" />
      </MapView>

      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate('CreateRide')}>
          <Text style={styles.btnText}>+ Publier</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.pdfBtn]} onPress={openManualPDF}>
          <Text style={styles.btnText}>PDF Guide</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, styles.langBtn]}
          onPress={() => i18n.changeLanguage(i18n.language === 'fr' ? 'en' : 'fr')}
        >
          <Text style={styles.btnText}>FR / EN</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={rides}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 15 }}
        ListEmptyComponent={<Text style={styles.empty}>Aucun trajet disponible pour le moment.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.route}>{item.depart} ➝ {item.destination}</Text>
              <Text style={styles.details}>🕒 {item.heure}  |  💰 {item.prix} DT  |  💺 {item.places} places</Text>
            </View>
            <TouchableOpacity style={styles.bookBtn} onPress={() => handleBook(item)}>
              <Text style={styles.btnText}>Réserver</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity style={styles.logoutBtn} onPress={() => { signOut(auth); navigation.replace('Login'); }}>
        <Text style={styles.btnText}>{t('logout')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  map: { width: '100%', height: 220 },
  actionsRow: { flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#fff', elevation: 2 },
  actionBtn: { backgroundColor: '#1e3a8a', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 6 },
  pdfBtn: { backgroundColor: '#d97706' },
  langBtn: { backgroundColor: '#4b5563' },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 10, flexDirection: 'row', alignItems: 'center', elevation: 1 },
  route: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  details: { fontSize: 13, color: '#4b5563', marginTop: 4 },
  bookBtn: { backgroundColor: '#059669', padding: 10, borderRadius: 6, marginLeft: 10 },
  logoutBtn: { backgroundColor: '#dc2626', padding: 12, margin: 15, borderRadius: 8, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  empty: { textAlign: 'center', color: '#6b7280', marginTop: 20 }
});