import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getAuth } from 'firebase/auth';

// ⚠️ עדכן את זה עם ה-config שלך מ-Firebase Console
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "18d10.firebaseapp.com",
  databaseURL: "https://18d10-default-rtdb.firebaseio.com",
  projectId: "18d10",
  storageBucket: "18d10.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
export const auth = getAuth(app);
