import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAzbMokXQ0tp6wL3H0BI-IlErmp3uropUg",
  authDomain: "campuslostandfound-257fe.firebaseapp.com",
  projectId: "campuslostandfound-257fe",
  storageBucket: "campuslostandfound-257fe.firebasestorage.app",
  messagingSenderId: "110235910152",
  appId: "1:110235910152:web:6a99fa22bc474518fc11bd"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);