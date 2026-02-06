// Import Firebase Core
import { initializeApp } from "firebase/app";

// Import Firebase Services you will use
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCkcMEVOvFuzRiB-nH7kDqIoQilo8EwmN0",
  authDomain: "login-133a1.firebaseapp.com",
  projectId: "login-133a1",
  storageBucket: "login-133a1.firebasestorage.app",
  messagingSenderId: "94401527820",
  appId: "1:94401527820:web:f56c919b2c8d9cf9422e29",
  measurementId: "G-HJFBC9CQRJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase Services
export const auth = getAuth(app);
export const db = getFirestore(app);
