// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCg1tEzGwsECyxJecCrsX1wZtqJ83kPTOU",
  authDomain: "qrbased-29c09.firebaseapp.com",
  projectId: "qrbased-29c09",
  storageBucket: "qrbased-29c09.firebasestorage.app",
  messagingSenderId: "237744219679",
  appId: "1:237744219679:web:58ade2f50544434435d72a",
  measurementId: "G-D5MDR3FZRQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
console.log(app);