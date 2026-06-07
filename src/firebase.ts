import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  User as FirebaseUser 
} from "firebase/auth";
import { 
  getFirestore, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  deleteDoc, 
  collection, 
  serverTimestamp, 
  Timestamp 
} from "firebase/firestore";
import firebaseConfig from "../firebase-applet-config.json";

// Initialize Firebase SDKs
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth();

// --- FIRESTORE ADVANCED ZERO-TRUST ERROR HANDLING ---
export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error("Firestore Compliance Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// --- AUTHENTICATION FLOWS ---
export async function signInWithGoogle(): Promise<FirebaseUser> {
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    await syncUserProfile(result.user);
    return result.user;
  } catch (error) {
    console.error("Google Auth Error:", error);
    throw error;
  }
}

export async function signOutUser(): Promise<void> {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Logout Error:", error);
    throw error;
  }
}

// --- DATABASE DATA SYNCHRONIZATION WITH SCHEMA ENFORCEMENT ---

/**
 * Creates or updates user record inside /users/{uid} matching core schema.
 */
export async function syncUserProfile(user: FirebaseUser): Promise<void> {
  const userDocPath = `users/${user.uid}`;
  try {
    const userDocRef = doc(db, "users", user.uid);
    const existingSnap = await getDoc(userDocRef);

    if (!existingSnap.exists()) {
      // First-time profile creation: uid, email, createdAt, updatedAt
      const payload = {
        uid: user.uid,
        email: user.email || "",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(userDocRef, payload);
    } else {
      // Profile update matching strict difference key checks
      const payload = {
        uid: user.uid,
        email: user.email || "",
        createdAt: existingSnap.data().createdAt, // Keep immutable
        updatedAt: serverTimestamp(),
      };
      await setDoc(userDocRef, payload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userDocPath);
  }
}

/**
 * Load starred metropolis documents from subcollection: /users/{userId}/stars/{cityId}
 */
export async function loadUserStarredCities(userId: string): Promise<string[]> {
  const starsPath = `users/${userId}/stars`;
  try {
    const starsColRef = collection(db, "users", userId, "stars");
    const snapshot = await getDocs(starsColRef);
    const cityIds: string[] = [];
    snapshot.forEach(docSnap => {
      const data = docSnap.data();
      if (data && data.cityId) {
        cityIds.push(data.cityId);
      }
    });
    return cityIds;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, starsPath);
    return [];
  }
}

/**
 * Star a city for user: /users/{userId}/stars/{cityId}
 */
export async function starCityInDB(userId: string, cityId: string): Promise<void> {
  const starDocPath = `users/${userId}/stars/${cityId}`;
  try {
    const docRef = doc(db, "users", userId, "stars", cityId);
    await setDoc(docRef, {
      cityId,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, starDocPath);
  }
}

/**
 * Unstar a city for user: /users/{userId}/stars/{cityId}
 */
export async function unstarCityInDB(userId: string, cityId: string): Promise<void> {
  const starDocPath = `users/${userId}/stars/${cityId}`;
  try {
    const docRef = doc(db, "users", userId, "stars", cityId);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, starDocPath);
  }
}
