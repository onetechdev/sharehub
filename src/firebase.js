// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyCmqSzSn6RBXw4e7GVWOggcSWXfKAPylDM",
  authDomain: "azlan-9f690.firebaseapp.com",
  projectId: "azlan-9f690",
  storageBucket: "azlan-9f690.firebasestorage.app",
  messagingSenderId: "282058504113",
  appId: "1:282058504113:web:8f152b761c3cbbd4feaf90",
  measurementId: "G-SCPCE2DWNV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const analytics = getAnalytics(app);

// Google Provider
export const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: "select_account"
});

export default app;