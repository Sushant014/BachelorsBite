/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User as FirebaseUser,
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut as fbSignOut,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from '../lib/firebase';
import { UserProfile, UserRole } from '../types';

const PENDING_ROLE_KEY = 'bachelorbite_pending_auth_role';

function readPendingRole(): UserRole {
  try {
    const val = window.sessionStorage.getItem(PENDING_ROLE_KEY);
    if (val === 'customer' || val === 'chef' || val === 'admin') return val;
  } catch {
    // Ignore storage access restrictions in third-party iframes
  }
  return 'customer';
}

function writePendingRole(role: UserRole | null) {
  try {
    if (role) {
      window.sessionStorage.setItem(PENDING_ROLE_KEY, role);
    } else {
      window.sessionStorage.removeItem(PENDING_ROLE_KEY);
    }
  } catch {
    // Ignore storage access restrictions in third-party iframes
  }
}

function isTopLevelBrowserWindow(): boolean {
  try {
    return typeof window !== 'undefined' && window.self === window.top;
  } catch {
    return false;
  }
}

interface AuthContextType {
  firebaseUser: FirebaseUser | null;
  userProfile: UserProfile | null;
  loading: boolean;
  signInWithGoogle: (role?: UserRole) => Promise<void>;
  signInDemo: (role: UserRole) => void;
  signOut: () => Promise<void>;
  updateUserRole: (role: UserRole) => Promise<void>;
}

export function getAuthErrorMessage(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';
  const host = typeof window !== 'undefined' ? window.location.hostname : 'your domain';

  switch (code) {
    case 'auth/unauthorized-domain':
      return `This domain (${host}) is not authorized for Google Sign-In. Add "${host}" in Firebase Console → Authentication → Settings → Authorized domains.`;
    case 'auth/popup-blocked':
      return 'Sign-in popup was blocked by your browser. Please allow popups for this site and try again.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Google Sign-In was cancelled before completion. Please try again.';
    case 'auth/operation-not-allowed':
      return 'Google Sign-In is not enabled in Firebase Console → Authentication → Sign-in method.';
    case 'auth/network-request-failed':
      return 'Network error while connecting to Google Sign-In. Check your internet connection and retry.';
    default:
      return error instanceof Error && error.message
        ? `Google Sign-In failed: ${error.message}`
        : 'Google Sign-In could not be completed. Please try again or use Quick Demo Access.';
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const syncUserProfile = async (fbUser: FirebaseUser, preferredRole: UserRole = 'customer') => {
    const fallbackProfile: UserProfile = {
      uid: fbUser.uid,
      email: fbUser.email || '',
      displayName: fbUser.displayName || 'BachelorBite User',
      role: preferredRole,
      createdAt: new Date().toISOString(),
    };
    try {
      const userRef = doc(db, 'users', fbUser.uid);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        setUserProfile(userSnap.data() as UserProfile);
      } else {
        await setDoc(userRef, fallbackProfile);
        setUserProfile(fallbackProfile);
      }
    } catch (error) {
      console.warn('Firestore user profile unavailable; using auth profile:', error);
      setUserProfile(fallbackProfile);
    }
  };

  useEffect(() => {
    getRedirectResult(auth)
      .then(async (result) => {
        if (result?.user) {
          const savedRole = readPendingRole();
          writePendingRole(null);
          await syncUserProfile(result.user, savedRole);
        }
      })
      .catch((error) => {
        console.warn('Google redirect sign-in check failed:', error);
      });

    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser) {
        const savedRole = readPendingRole();
        await syncUserProfile(fbUser, savedRole);
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async (role: UserRole = 'customer') => {
    try {
      writePendingRole(role);
      const result = await signInWithPopup(auth, googleProvider);
      writePendingRole(null);
      await syncUserProfile(result.user, role);
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';

      // On standalone mobile browsers (e.g., Render), fall back to redirect if popup is blocked
      if (isTopLevelBrowserWindow() && code === 'auth/popup-blocked') {
        await signInWithRedirect(auth, googleProvider);
        return;
      }

      writePendingRole(null);
      console.error('Google Sign-In Error:', error);
      throw error;
    }
  };

  const signInDemo = (role: UserRole) => {
    const demoProfiles: Record<UserRole, UserProfile> = {
      customer: {
        uid: 'demo_customer_123',
        email: 'rahul.student@bachelorbite.com',
        displayName: 'Rahul Sharma (Student)',
        role: 'customer',
        phone: '+91 98765 43210',
        address: 'Room 402, Ganga Hostel, IIT Campus',
        createdAt: new Date().toISOString(),
      },
      chef: {
        uid: 'demo_chef_123',
        email: 'sharma.kitchen@bachelorbite.com',
        displayName: 'Aunty Sharma (Home Chef)',
        role: 'chef',
        phone: '+91 91234 56789',
        address: 'B-12, Green Park Colony',
        createdAt: new Date().toISOString(),
      },
      admin: {
        uid: 'demo_admin_123',
        email: 'admin@bachelorbite.com',
        displayName: 'Master Admin',
        role: 'admin',
        phone: '+91 99999 88888',
        address: 'BachelorBite HQ, Tech Park',
        createdAt: new Date().toISOString(),
      },
    };
    setUserProfile(demoProfiles[role]);
  };

  const signOut = async () => {
    try {
      await fbSignOut(auth);
      setUserProfile(null);
    } catch (error) {
      console.error('Sign Out Error:', error);
    }
  };

  const updateUserRole = async (role: UserRole) => {
    if (userProfile) {
      const updated = { ...userProfile, role };
      setUserProfile(updated);
      if (firebaseUser) {
        try {
          await setDoc(doc(db, 'users', firebaseUser.uid), updated, { merge: true });
        } catch (error) {
          console.warn('Firestore role update skipped while offline:', error);
        }
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        userProfile,
        loading,
        signInWithGoogle,
        signInDemo,
        signOut,
        updateUserRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
