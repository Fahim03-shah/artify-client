import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../firebase/firebase.config';

const AuthContext = createContext(null);
const googleProvider = new GoogleAuthProvider();

// Components only need a plain snapshot of the Firebase user.
const toSnapshot = (user) =>
  user
    ? { uid: user.uid, email: user.email, displayName: user.displayName, photoURL: user.photoURL }
    : null;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // `loading` stays true until Firebase has restored the saved session. Private routes
  // wait for it, which is what keeps a signed in person on the page after a reload.
  const [loading, setLoading] = useState(true);

  useEffect(
    () =>
      onAuthStateChanged(auth, (firebaseUser) => {
        setUser(toSnapshot(firebaseUser));
        setLoading(false);
      }),
    [],
  );

  const value = useMemo(
    () => ({
      user,
      loading,
      register: async ({ name, email, password, photoURL }) => {
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(credential.user, { displayName: name, photoURL: photoURL || null });
        setUser(toSnapshot(auth.currentUser));
        return credential.user;
      },
      login: (email, password) => signInWithEmailAndPassword(auth, email, password),
      loginWithGoogle: () => signInWithPopup(auth, googleProvider),
      logout: () => signOut(auth),
    }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>.');
  return context;
}
