// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, push, set, onValue, get } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyC7ljadgaMR3ItVoTajLV111IscnbpXxhs",
  authDomain: "eagles8ball-e5827.firebaseapp.com",
  databaseURL: "https://eagles8ball-e5827-default-rtdb.firebaseio.com",
  projectId: "eagles8ball-e5827",
  storageBucket: "eagles8ball-e5827.firebasestorage.app",
  messagingSenderId: "262907726749",
  appId: "1:262907726749:web:b80ffdc1ef2ffbd0b87d74",
  measurementId: "G-C76DBPP3HT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, push, set, onValue, get };
