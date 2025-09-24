// Firebase config usando CDN (já está carregado no index.html)

// Retorna as instâncias do Firebase já carregadas via CDN
export const getFirebaseAuth = () => {
  return window.firebase.auth();
};

export const getFirestore = () => {
  return window.firebase.firestore();
};

export const getFirebaseApp = () => {
  return window.firebase.app();
};

// Configuração
export const firebaseConfig = {
  apiKey: "AIzaSyBHIT4HJdSAvS3aaqTzZ9jwd-gHgvKlpdA",
  authDomain: "schoollink-seu-raul.firebaseapp.com",
  projectId: "schoollink-seu-raul",
  storageBucket: "schoollink-seu-raul.firebasestorage.app",
  messagingSenderId: "531053062365",
  appId: "1:531053062365:web:d6a19241458a15a3675334"
};