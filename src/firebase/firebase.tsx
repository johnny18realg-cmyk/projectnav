import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB8p_p2JXmBZro1b70e2t92FgL5XJMjb5k",
  authDomain: "colegio-53c9c.firebaseapp.com",
  projectId: "colegio-53c9c",
  storageBucket: "colegio-53c9c.firebasestorage.app",
  messagingSenderId: "844747597949",
  appId: "1:844747597949:web:de6b4e5ca33ae2bcfee914",
  measurementId: "G-EZHBKWQQB7",
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };
