import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAUpup1pELz9WV3k1YarSBo6e1WOutlJuA",
  authDomain: "cinelist-71306.firebaseapp.com",
  projectId: "cinelist-71306",
  storageBucket: "cinelist-71306.firebasestorage.app",
  messagingSenderId: "293693339698",
  appId: "1:293693339698:web:b063cd9a47fd4956eb642b"
};

// init app (anti double init)
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, db, googleProvider };
