// Firebase Configuration
// Project: monitoring-iot-29ac6

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCAxUt2hLjVEcMeJ-fkPzvJfQtLgS_CA38",
  authDomain: "dsaawd-e7140.firebaseapp.com",
  projectId: "dsaawd-e7140",
  storageBucket: "dsaawd-e7140.firebasestorage.app",
  messagingSenderId: "446987388833",
  appId: "1:446987388833:web:f71a256e6dc6cf1de2ede0",
  measurementId: "G-48HKTTR2LQ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export default app;
