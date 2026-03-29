// Import Firebase SDKs (Browser version)
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

// Your Firebase configuration (THIS PART IS CORRECT FROM YOU)
const firebaseConfig = {
  apiKey: "AIzaSyC4Xeioif67DkYcTNzpLVHiNVOCJLGe-XM",
  authDomain: "digital-credit-record-system.firebaseapp.com",
  projectId: "digital-credit-record-system",
  storageBucket: "digital-credit-record-system.firebasestorage.app",
  messagingSenderId: "347282444106",
  appId: "1:347282444106:web:5b634914153b1727aabbb3",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
