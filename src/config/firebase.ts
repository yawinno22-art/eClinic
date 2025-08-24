import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: 'AIzaSyDuR4enLv_QuxZqS2XumoD2HWGm-dqZQ9c',
  authDomain: 'eclinic-gh-9b845.firebaseapp.com',
  projectId: 'eclinic-gh-9b845',
  storageBucket: 'eclinic-gh-9b845.firebasestorage.app',
  messagingSenderId: '58379045476',
  appId: '1:58379045476:web:5a2a6d18733a8b353c2d71',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
