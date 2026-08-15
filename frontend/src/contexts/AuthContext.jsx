import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

const AuthContext = createContext(null);

// Normalizes role values coming from Firestore so mismatched casing
// (e.g. "teamleader", "Team Leader", "TEAMLEADER") never breaks
// role checks anywhere in the app.
function normalizeRole(rawRole) {
  if (!rawRole) return rawRole;
  const key = rawRole.toString().trim().toLowerCase().replace(/[\s_-]/g, '');
  const map = {
    owner: 'owner',
    teamleader: 'teamLeader',
    salesemployee: 'salesEmployee',
  };
  return map[key] || rawRole;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // Firebase auth user
  const [profile, setProfile] = useState(null); // Firestore /employees profile (has role)
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const snap = await getDoc(doc(db, 'employees', firebaseUser.uid));
        const data = snap.exists() ? snap.data() : null;
        setProfile(data ? { ...data, role: normalizeRole(data.role) } : null);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const login = (email, password) => signInWithEmailAndPassword(auth, email, password);
  const logout = () => signOut(auth);
  const resetPassword = (email) => sendPasswordResetEmail(auth, email);

  // role: 'owner' | 'teamLeader' | 'salesEmployee'
  const value = { user, profile, role: profile?.role, loading, login, logout, resetPassword };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);