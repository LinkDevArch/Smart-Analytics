import { initializeApp, getApps, getApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getFirestore } from 'firebase/firestore';

// Environment credentials prepared for Firebase integration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "mock-api-key-smart-analytics",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "smart-analytics-uniajc.firebaseapp.com",
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL || "https://smart-analytics-uniajc-default-rtdb.firebaseio.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "smart-analytics-uniajc",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "smart-analytics-uniajc.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "1234567890",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:1234567890:web:abcdef123456"
};

// Initialize Firebase safely
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const realtimeDb = getDatabase(app);
export const firestore = getFirestore(app);
export default app;
