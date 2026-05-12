import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAQg4_MKNfW8oJ5bgK2YPG7sXcN1T1hxwo",
  authDomain: "spck-13088.firebaseapp.com",
  projectId: "spck-13088",
  storageBucket: "spck-13088.firebasestorage.app",
  messagingSenderId: "912006520476",
  appId: "1:912006520476:web:3190c5155927bfb16f5759",
  measurementId: "G-JEF75S8B4M"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export {app, auth, db}