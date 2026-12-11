import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Configuracion de Firebase (proyecto Cruz Azul)
const firebaseConfig = {
  apiKey: "AIzaSyColnz0R00UkhDE9yYtyoPPExbAVxAxoEE",
  authDomain: "cruz-azul-8a2bb.firebaseapp.com",
  projectId: "cruz-azul-8a2bb",
  storageBucket: "cruz-azul-8a2bb.firebasestorage.app",
  messagingSenderId: "128367256041",
  appId: "1:128367256041:web:a8084b51de0fe7196e2b78",
  measurementId: "G-6XTGJE5R5T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
