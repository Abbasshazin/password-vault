// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCzJmlo2awwolyETZu3YUrh-nrjeQlz40A",
  authDomain: "passwordvault-123.firebaseapp.com",
  projectId: "passwordvault-123",
  storageBucket: "passwordvault-123.firebasestorage.app",
  messagingSenderId: "546180091326",
  appId: "1:546180091326:web:b12878748b90b00521fdef",
  measurementId: "G-9JGM4N5RTR"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
