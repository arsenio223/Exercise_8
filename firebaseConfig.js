import { initializeApp } from 'firebase/app';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCIq3e6ZhrKduA90jvP0SZzHtClILxnABA",
  authDomain: "groupproject-82671.firebaseapp.com",
  projectId: "groupproject-82671",
  storageBucket: "groupproject-82671.firebasestorage.app",
  messagingSenderId: "945763271611",
  appId: "1:945763271611:web:be02e37aa9f8ea24637a9e"
  // Note: measurementId is removed because analytics is not needed for auth
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;