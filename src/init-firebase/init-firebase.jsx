import { initializeApp } from "firebase/app";
import { getAuth,createUserWithEmailAndPassword } from "firebase/auth";
import { getFirestore, collection, addDoc,doc ,onSnapshot,deleteDoc , getDocs} from 'firebase/firestore';
import { getDatabase,ref, set,push,updateProfile } from "firebase/database";
const firebaseConfig = {
  apiKey: "AIzaSyBTwy7cm-IlzW4TKcTe4fPjGECV_Hci22k",
  authDomain: "project-2def0.firebaseapp.com",
  projectId: "project-2def0",
  storageBucket: "project-2def0.firebasestorage.app",
  messagingSenderId: "1096148945568",
  appId: "1:1096148945568:web:2be4beb0147cb4e46b57c5",
  measurementId: "G-CLQK3W9FQ9"
};

initializeApp(firebaseConfig);
const auth=getAuth()
const db = getFirestore();
const database = getDatabase()
export {auth,db,database,ref,set ,push,createUserWithEmailAndPassword}