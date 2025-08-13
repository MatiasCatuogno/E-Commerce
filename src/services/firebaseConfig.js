// Importamos las funciones que necesitamos de Firebase
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Configuración de Firebase
const firebaseConfig = {
 apiKey: import.meta.env.VITE_apiKey,
 authDomain: import.meta.env.VITE_authDomain,
 projectId: import.meta.env.VITE_projectId,
 storageBucket: import.meta.env.VITE_storageBucket,
 messagingSenderId: import.meta.env.VITE_messagingSenderId,
 appId: import.meta.env.VITE_appId,
};

// Exportamos la inicialización de Firebase y la base de datos
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);