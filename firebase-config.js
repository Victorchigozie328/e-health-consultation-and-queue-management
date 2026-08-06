// firebase-config.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// Your Firebase configuration
 const firebaseConfig = {
    apiKey: "AIzaSyDNcj96bMn2F9cmBsj0dPNKc2-K-fYu4Bs",
    authDomain: "carepulse-f2a42.firebaseapp.com",
    projectId: "carepulse-f2a42",
    storageBucket: "carepulse-f2a42.firebasestorage.app",
    messagingSenderId: "583326826754",
    appId: "1:583326826754:web:597e0a00432d183732c21b",
    measurementId: "G-CNM799C5FH"
  };
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);