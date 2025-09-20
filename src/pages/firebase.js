import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCxOTYC3Sd6b9myOndYbpEMzvlqB7t8lT8",
  authDomain: "wallpaperapp-63fa1.firebaseapp.com",
  projectId: "wallpaperapp-63fa1",
  storageBucket: "wallpaperapp-63fa1.firebasestorage.app",
  messagingSenderId: "145068644406",
  appId: "1:145068644406:web:eff21ee90ef92c483e6097",
  measurementId: "G-CDZQ5LR1D7"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);