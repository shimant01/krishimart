import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD4y0aNYeM-XBYYJp-ZTvwsP8qoCDA2IRY",
  authDomain: "krishimart-8d816.firebaseapp.com",
  projectId: "krishimart-8d816",
  storageBucket: "krishimart-8d816.firebasestorage.app",
  messagingSenderId: "12078287105",
  appId: "1:12078287105:web:3096cc9d49057c6b43f300"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = () => signInWithPopup(auth, googleProvider);
export const firebaseSignOut = () => signOut(auth);
