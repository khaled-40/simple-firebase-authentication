// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBXI8GFSkoEOULTJoeBWgrJXvszYkTZ1_4",
  authDomain: "simple-firebase-authenti-130f3.firebaseapp.com",
  projectId: "simple-firebase-authenti-130f3",
  storageBucket: "simple-firebase-authenti-130f3.firebasestorage.app",
  messagingSenderId: "765644041201",
  appId: "1:765644041201:web:db5c8e1dace0c6a9127250"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);