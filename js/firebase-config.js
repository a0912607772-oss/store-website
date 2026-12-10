// Firebase Configuration for 宏道柒柒視障按摩
// 支援 Google Firebase 即時資料庫 (Realtime Database & Firestore)
const firebaseConfig = {
  apiKey: "AIzaSyBlcrHhEiixXJBcsyrmiLcChjiMalj9a4g",
  authDomain: "massage-8c87f.firebaseapp.com",
  databaseURL: "https://massage-8c87f-default-rtdb.firebaseio.com",
  projectId: "massage-8c87f",
  storageBucket: "massage-8c87f.firebasestorage.app",
  messagingSenderId: "185005493530",
  appId: "1:185005493530:web:36d86abf36d239ddd1f0a3",
  measurementId: "G-1KF8T410LF"
};

// 檢查是否已配置有效 Firebase 設定
const isFirebaseConfigured = () => {
  return Boolean(firebaseConfig && firebaseConfig.apiKey && firebaseConfig.apiKey !== "YOUR_API_KEY");
};

export { firebaseConfig, isFirebaseConfigured };
