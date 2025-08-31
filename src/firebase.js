// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";  // <-- use auth for login/signup
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyA2C-DQOy2zXoJPYXe_nDuTo04o9o70zhw",
  authDomain: "ilyas-6f4dc.firebaseapp.com",
  projectId: "ilyas-6f4dc",
  storageBucket: "ilyas-6f4dc.appspot.com", // ✅ fixed
  messagingSenderId: "742688908431",
  appId: "1:742688908431:web:14601a563142055d423cfa",
  measurementId: "G-60N7WGJRWC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);   // ✅ use this for authentication
const analytics = getAnalytics(app);
