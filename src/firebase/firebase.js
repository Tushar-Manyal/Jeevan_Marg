// // client/src/firebase/firebaseConfig.js
// export const firebaseConfig = {
//   apiKey: "YOUR_API_KEY",
//   authDomain: "your-project.firebaseapp.com",
//   projectId: "your-project-id",
//   storageBucket: "your-project.appspot.com",
//   messagingSenderId: "123456789",
//   appId: "1:123456789:web:abcdef123456"
// };

// export default firebaseConfig;







// src/firebase/firebase.js   ← REPLACE YOUR CURRENT FILE WITH THIS

// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";

// const firebaseConfig = {
//   apiKey: "YOUR_API_KEY",
//   authDomain: "your-project.firebaseapp.com",
//   projectId: "your-project-id",
//   storageBucket: "your-project.appspot.com",
//   messagingSenderId: "123456789",
//   appId: "1:123456789:web:abcdef123456"
// };

// const app = initializeApp(firebaseConfig);

// // Export like this (named exports)
// export const auth = getAuth(app);
// export const db = getFirestore(app);




// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";

// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional


// const firebaseConfig = {
//   apiKey: "AIzaSyA5uWQVpTb0oF2mqgdK7h00OUhYRphKnWU",
//   authDomain: "login-signup-jeevanmarg.firebaseapp.com",
//   projectId: "login-signup-jeevanmarg",
//   storageBucket: "login-signup-jeevanmarg.firebasestorage.app",
//   messagingSenderId: "974452025386",
//   appId: "1:974452025386:web:828295987124b659163b53",
//   measurementId: "G-CWE013WYVF"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// const analytics = getAnalytics(app);
// export const auth = getAuth(app);
// export const db = getFirestore(app);








// //new one 
// import { initializeApp } from "firebase/app";
// import { browserLocalPersistence, getAuth, setPersistence } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";

// const firebaseConfig = {
//   apiKey: "AIzaSyA5uWQVpTb0oF2mqgdK7h00OUhYRphKnWU",
//   authDomain: "login-signup-jeevanmarg.firebaseapp.com",
//   projectId: "login-signup-jeevanmarg",
//   storageBucket: "login-signup-jeevanmarg.firebasestorage.app",
//   messagingSenderId: "974452025386",
//   appId: "1:974452025386:web:828295987124b659163b53",
//   measurementId: "G-CWE013WYVF"
// };


// const app = initializeApp(firebaseConfig);

// // REMOVE ANALYTICS → IT BREAKS WEB_APPS
// setPersistence(auth, browserLocalPersistence)
//   .catch(() => console.log("Persistence already set"));

// export { auth };
// export const auth = getAuth(app);
// export const db = getFirestore(app);




//new 2
// src/firebase/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA5uWQVpTb0oF2mqgdK7h00OUhYRphKnWU",
  authDomain: "login-signup-jeevanmarg.firebaseapp.com",
  projectId: "login-signup-jeevanmarg",
  storageBucket: "login-signup-jeevanmarg.firebasestorage.app",
  messagingSenderId: "974452025386",
  appId: "1:974452025386:web:828295987124b659163b53",
  measurementId: "G-CWE013WYVF"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Login ko hamesha yaad rakhega (fast loading)
setPersistence(auth, browserLocalPersistence).catch(() => {});

export { auth, db };   // ← SIRF EK BAAR EXPORT KIYA
