// DANGER!!!
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD2BnVMCu4ugouOw26TwOyvkAXzbC6xkLM",
  authDomain: "react-firebase-auth-f485a.firebaseapp.com",
  projectId: "react-firebase-auth-f485a",
  storageBucket: "react-firebase-auth-f485a.firebasestorage.app",
  messagingSenderId: "419311519603",
  appId: "1:419311519603:web:8cf7f6971ae7ca3b022706",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
