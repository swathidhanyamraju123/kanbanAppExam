
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAgXHi-nYhVvhukfZBv4m8KrE6zO_tneOY",
  authDomain: "kanapp-ea5a3.firebaseapp.com",
  projectId: "kanapp-ea5a3",
  storageBucket: "kanapp-ea5a3.firebasestorage.app",
  messagingSenderId: "497103653694",
  appId: "1:497103653694:web:7e2efbeeec44ea428b3a6f"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);