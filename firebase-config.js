/* Firebase Console > Project settings > Your apps ನಲ್ಲಿ ಸಿಗುವ ನಿಮ್ಮದೇ config ಹಾಕಿ.
   ಈ starter project ಗಾಗಿ ಪ್ರತ್ಯೇಕ Firebase Project ರಚಿಸಿ. */
const firebaseConfig = {
  apiKey: "PASTE_YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_FIREBASE_APP_ID"
};
if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
