import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase/config";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState();
  const [loading, setLoading] = useState(true);

  async function signup(email, password, additionalData = {}) {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    // Create user document in Firestore with default role
    await setDoc(doc(db, "users", userCredential.user.uid), {
      email: email,
      role: additionalData.role || "planner",
      displayName: additionalData.displayName || null,
      firstName: additionalData.firstName || null,
      lastName: additionalData.lastName || null,
      phone: additionalData.phone || null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
      status: "active",
      ...additionalData,
    });

    return userCredential;
  }

  async function login(email, password) {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    // Update last login timestamp
    try {
      await setDoc(
        doc(db, "users", userCredential.user.uid),
        {
          lastLoginAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (error) {
      console.error("Error updating login timestamp:", error);
    }

    return userCredential;
  }

  async function loginWithGoogle(role = "planner") {
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);
    let isNewUser = false;

    // Create or update user document in Firestore
    try {
      const userDoc = doc(db, "users", userCredential.user.uid);

      // Check if this is a new user (no existing role)
      const userSnapshot = await getDoc(userDoc);
      if (!userSnapshot.exists() || !userSnapshot.data().role) {
        isNewUser = true;
        await setDoc(
          userDoc,
          {
            email: userCredential.user.email,
            displayName: userCredential.user.displayName || null,
            photoURL: userCredential.user.photoURL || null,
            role: role,
            status: "active",
            createdAt: serverTimestamp(),
            lastLoginAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      } else {
        // Existing user - just update login timestamp
        await setDoc(
          userDoc,
          {
            lastLoginAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      }
    } catch (error) {
      console.error("Error creating/updating user document:", error);
    }

    return { userCredential, isNewUser };
  }

  function logout() {
    return signOut(auth);
  }

  useEffect(() => {
    let mounted = true;

    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        if (mounted) {
          setCurrentUser(user);
          setLoading(false);
        }
      },
      (error) => {
        console.error('Auth state change error:', error);
        if (mounted) {
          setCurrentUser(null);
          setLoading(false);
        }
      }
    );

    return () => {
      mounted = false;
      if (unsubscribe) {
        try {
          unsubscribe();
        } catch (err) {
          console.error('Error unsubscribing from auth:', err);
        }
      }
    };
  }, []);

  const value = {
    currentUser,
    signup,
    login,
    loginWithGoogle,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
