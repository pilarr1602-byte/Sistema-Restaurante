// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-analytics.js";

// Your web app's Firebase configuration (TUS DATOS)
  const firebaseConfig = {
    apiKey: "AIzaSyDKQO1hwMnyfVKMLPbGvzPYyigNfno1WWY",
    authDomain: "sakurarestaurant1-c90a5.firebaseapp.com",
    projectId: "sakurarestaurant1-c90a5",
    storageBucket: "sakurarestaurant1-c90a5.firebasestorage.app",
    messagingSenderId: "864876802258",
    appId: "1:864876802258:web:2c767936c45e6c452afd0b",
    measurementId: "G-DC5P59HBRF"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

// Función para crear usuarios de prueba automáticamente
export async function initAuth() {
    const { createUserWithEmailAndPassword, signInWithEmailAndPassword } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js");
    
    // Intentar crear admin
    try {
        await signInWithEmailAndPassword(auth, "admin@sakura.mx", "admin123");
        console.log("✅ Admin ya existe");
    } catch {
        try {
            await createUserWithEmailAndPassword(auth, "admin@sakura.mx", "admin123");
            await createUserWithEmailAndPassword(auth, "usuario@test.com", "123456");
            console.log("✅ Usuarios de prueba creados");
        } catch(e) {
            console.log("⚠️ Usuarios ya existían o error:", e.message);
        }
    }
}