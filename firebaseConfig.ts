import { getApp, getApps, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD_wTIo9_m0XxCFPYfDg-4GYcjRJOqOPpg",
  authDomain: "tictactoeapp-a75cd.firebaseapp.com",
  projectId: "tictactoeapp-a75cd",
  storageBucket: "tictactoeapp-a75cd.firebasestorage.app",
  messagingSenderId: "424177079756",
  appId: "1:424177079756:web:9f97a6647b81d9331f3969",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app);
