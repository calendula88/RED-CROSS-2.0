import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GithubAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyA9O5_IXqEQWbrNdnZJSQmT7lgqe03OPnQ",
  authDomain: "mobile-app-7c408.firebaseapp.com",
  projectId: "mobile-app-7c408",
  storageBucket: "mobile-app-7c408.firebasestorage.app",
  messagingSenderId: "503587614514",
  appId: "1:503587614514:web:2687107b0d0c0f2abcf12b",
  measurementId: "G-8TS09FEHT9"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.firebaseAuth = auth;
window.createUser = (email, password) => createUserWithEmailAndPassword(auth, email, password);
window.signInUser = (email, password) => signInWithEmailAndPassword(auth, email, password);
window.signInWithGitHub = async () => {
  const provider = new GithubAuthProvider();
  const result = await signInWithPopup(auth, provider);
  return result.user;
};
window.onAuthChange = (cb) => onAuthStateChanged(auth, cb);
window.signOutUser = () => signOut(auth);
