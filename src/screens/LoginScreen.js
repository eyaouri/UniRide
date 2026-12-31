import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { useTranslation } from 'react-i18next';

export default function LoginScreen({ navigation }) {
  const { t, i18n } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      const userDoc = await getDoc(doc(db, 'users', userCred.user.uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        if (data.role === 'admin') {
          navigation.replace('Admin');
        } else if (data.estValide) {
          navigation.replace('Home');
        } else {
          Alert.alert('Info', 'Votre compte est en attente de validation par l\'admin.');
        }
      }
    } catch (error) {
      Alert.alert('Erreur', error.message);
    }
  };

  const handleRegister = async () => {
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, 'users', userCred.user.uid), {
        email,
        role: 'etudiant',
        estValide: false
      });
      Alert.alert('Succès', 'Compte créé ! En attente de validation.');
    } catch (error) {
      Alert.alert('Erreur', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('welcome')}</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Email universitaire"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Mot de passe"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.btn} onPress={handleLogin}>
        <Text style={styles.btnText}>{t('login')}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.btnSecondary]} onPress={handleRegister}>
        <Text style={styles.btnText}>{t('register')}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => i18n.changeLanguage(i18n.language === 'fr' ? 'en' : 'fr')}>
        <Text style={styles.langBtn}>Changer la langue (FR / EN)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 30, color: '#1e3a8a' },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 15, borderWidth: 1, borderColor: '#ddd' },
  btn: { backgroundColor: '#1e3a8a', padding: 15, borderRadius: 8, alignItems: 'center', marginBottom: 10 },
  btnSecondary: { backgroundColor: '#059669' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  langBtn: { textAlign: 'center', marginTop: 20, color: '#1e3a8a', textDecorationLine: 'underline' }
});