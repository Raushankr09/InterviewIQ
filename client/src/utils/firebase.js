import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "interviewiq-d071e.firebaseapp.com",
  projectId: "interviewiq-d071e",
  storageBucket: "interviewiq-d071e.firebasestorage.app",
  messagingSenderId: "1034028807813",
  appId: "1:1034028807813:web:987005460aa233be159bec",
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };