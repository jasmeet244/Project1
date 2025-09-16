// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth"

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDH4RgmKFEdkGNjWjKZsnZt28Zi1FCpPS4",
  authDomain: "reactproject-65c1f.firebaseapp.com",
  projectId: "reactproject-65c1f",
  storageBucket: "reactproject-65c1f.firebasestorage.app",
  messagingSenderId: "714384615095",
  appId: "1:714384615095:web:e6347bb515f28a8f78cf32"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)