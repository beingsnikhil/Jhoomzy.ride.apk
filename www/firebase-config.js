// ============================================================
// JHOOMZY PRODUCTION FIREBASE CONFIG
// Firebase Console (console.firebase.google.com) -> Project Settings -> Your Apps (Web)
// Yahan apni real keys paste karein:
// ============================================================
window.JHOOMZY_FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

window.JHOOMZY_CONFIG_READY = !window.JHOOMZY_FIREBASE_CONFIG.apiKey.startsWith("YOUR_");
