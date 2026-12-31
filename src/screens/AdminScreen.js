import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { collection, query, where, getDocs, updateDoc, doc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { auth, db } from '../config/firebase';
import { useTranslation } from 'react-i18next';

export default function AdminScreen({ navigation }) {
  const { t } = useTranslation();
  const [students, setStudents] = useState([]);

  const fetchPending = async () => {
    const q = query(
      collection(db, 'users'),
      where('role', '==', 'etudiant'),
      where('estValide', '==', false)
    );
    const snap = await getDocs(q);
    setStudents(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const approveStudent = async (id) => {
    await updateDoc(doc(db, 'users', id), { estValide: true });
    fetchPending();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('adminPanel')}</Text>

      <FlatList
        data={students}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.email} numberOfLines={1}>{item.email}</Text>
            <TouchableOpacity style={styles.approveBtn} onPress={() => approveStudent(item.id)}>
              <Text style={styles.btnText}>{t('validate')}</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Aucun étudiant en attente de validation
          </Text>
        }
      />

      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => {
          signOut(auth);
          navigation.replace('Login');
        }}
      >
        <Text style={styles.btnText}>{t('logout')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  email: { fontSize: 16, flex: 1, marginRight: 10 },
  approveBtn: { backgroundColor: '#059669', padding: 10, borderRadius: 6 },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#666',
    fontSize: 16,
  },
  logoutBtn: {
    backgroundColor: '#dc2626',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  btnText: { color: '#fff', fontWeight: 'bold' },
});