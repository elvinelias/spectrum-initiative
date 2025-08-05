// src/firebase.js

import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getAnalytics } from "firebase/analytics"

// Your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBvbCcPxIGjX55vf-aBOnR5PmrgN7bd8H0",
  authDomain: "spectrum-initiative-auth.firebaseapp.com",
  projectId: "spectrum-initiative-auth",
  storageBucket: "spectrum-initiative-auth.firebasestorage.app",
  messagingSenderId: "537136014863",
  appId: "1:537136014863:web:fe823ce649c28b72fe257a",
  measurementId: "G-4VZSE8PNH2"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const analytics = getAnalytics(app)

// ✅ Export Firebase Auth so you can use it in Login page
export const auth = getAuth(app)
