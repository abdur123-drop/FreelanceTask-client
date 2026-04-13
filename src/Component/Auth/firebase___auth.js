// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCJyw-PpNS7JrULBj1rQkrVTMbDquiQXmo",
  authDomain: "freelancetask-49e53.firebaseapp.com",
  projectId: "freelancetask-49e53",
  storageBucket: "freelancetask-49e53.firebasestorage.app",
  messagingSenderId: "315956920197",
  appId: "1:315956920197:web:adea2a62690c59e69f0eec"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)