/**
 * Konfigurasi Firebase terpusat.
 * Dipakai bersama oleh dashboard Admin dan aplikasi Kasir supaya
 * keduanya membaca/menulis ke Firestore project yang sama.
 */
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyDGFZUOEiuwpE6tv7SCDkxmtpah7SBi6_8',
  authDomain: 'fishsupplier.firebaseapp.com',
  projectId: 'fishsupplier',
  storageBucket: 'fishsupplier.firebasestorage.app',
  messagingSenderId: '895876743712',
  appId: '1:895876743712:web:dffd0e0d214aa3547b3245',
  measurementId: 'G-FVXHNGH03S',
};

const app = initializeApp(firebaseConfig);

// Firestore database — sumber data bersama untuk collection `pesanan`.
export const db = getFirestore(app, 'fishsupplier');
