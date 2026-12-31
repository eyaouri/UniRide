import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDG8MNI43NAhx5CUdAWYY7_1aZA9xQr1Fw",
  authDomain: "uniride-33404.firebaseapp.com",
  projectId: "uniride-33404",
  storageBucket: "uniride-33404.firebasestorage.app",
  messagingSenderId: "156564912992",
  appId: "1:156564912992:web:584ea3479a5e88fe837c05",
  measurementId: "G-TJR11T8B55"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);