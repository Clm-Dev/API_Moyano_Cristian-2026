// === CONFIGURACIÓN DE VARIABLES DE ENTORNO ===
import dotenv from "dotenv";
dotenv.config();

// === LIBRERÍAS EXTERNAS (FIREBASE) ===
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// === CONFIGURACIÓN DE CREDENCIALES ===
const firebaseConfig = {
  apiKey: process.env.API_KEY,
  authDomain: process.env.AUTH_DOMAIN,
  projectId: process.env.PROJECT_ID,
  storageBucket: process.env.STORAGE_BUCKET,
  messagingSenderId: process.env.MESSAGING_SENDER_ID,
  appId: process.env.APP_ID,
};

// === INICIALIZACIÓN DE SERVICIOS ===
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default db;