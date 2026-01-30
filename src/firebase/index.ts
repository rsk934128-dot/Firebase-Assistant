'use client';
import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import firebaseConfig from './config';

let firebaseApp: FirebaseApp;
let auth: Auth;
let firestore: Firestore;

// Using a function to initialize and get the services
function initializeFirebase() {
  if (getApps().length === 0) {
    firebaseApp = initializeApp(firebaseConfig);
  } else {
    firebaseApp = getApps()[0];
  }

  auth = getAuth(firebaseApp);
  firestore = getFirestore(firebaseApp);

  return { firebaseApp, auth, firestore };
}

// Re-exporting hooks and providers
export * from './provider';
export * from './auth/use-user';

// Exporting the initialization function
export { initializeFirebase };
