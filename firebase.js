// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCXbujsv_QWGgRf70-R0U4W5AOZTNU0LF4",
  authDomain: "sr-warnock-group.firebaseapp.com",
  projectId: "sr-warnock-group",
  storageBucket: "sr-warnock-group.firebasestorage.app",
  messagingSenderId: "677939225389",
  appId: "1:677939225389:web:14029b90411a0f0213e9a4",
  measurementId: "G-0FGL4VX4FD",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
