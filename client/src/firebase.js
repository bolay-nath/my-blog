// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration

// const firebaseConfig = {
//   apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
//   authDomain: 'mern-blog-b327f.firebaseapp.com',
//   projectId: 'mern-blog-b327f',
//   storageBucket: 'mern-blog-b327f.appspot.com',
//   messagingSenderId: '699397991367',
//   appId: '1:699397991367:web:88ff565ef72a182d6b87e2',
// };
const firebaseConfig = {
  apiKey: "AIzaSyBZPho8Js81rnOs2qM0TJaOMn9u1KV96HY",
  authDomain: "blogsite-3eb2d.firebaseapp.com",
  projectId: "blogsite-3eb2d",
  storageBucket: "blogsite-3eb2d.firebasestorage.app",
  messagingSenderId: "525192887643",
  appId: "1:525192887643:web:122c2466c566f237dfee7e",
  measurementId: "G-SG77XJVZWH"

};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
