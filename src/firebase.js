// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Konfigurasi Firebase dari project JuaLn Anda
const firebaseConfig = {
  apiKey: "AIzaSyAk5ctyJv7vxLSpREODzhD4BvCl0hDPc8s",
  authDomain: "jualn-93e20.firebaseapp.com",
  projectId: "jualn-93e20",
  storageBucket: "jualn-93e20.firebasestorage.app",
  messagingSenderId: "328734674577",
  appId: "1:328734674577:web:244b9408e4bb3d3e507930",
  measurementId: "G-5KX2TMQSQN"
};

// 1. Inisialisasi Firebase App
const app = initializeApp(firebaseConfig);

// 2. Inisialisasi Firebase Auth & Google Provider (Wajib untuk Login)
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();