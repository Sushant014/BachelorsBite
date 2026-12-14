/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  User as FirebaseUser, 
  signInWithPopup, 
  signOut as fbSignOut, 
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from '../lib/firebase';
import { UserProfile, UserRole } from '../types';

interface AuthContextType {
  firebaseUser: FirebaseUser | null;
  userProfile: UserProfile | null;
  loading: boolean;
  signInWithGoogle: (role?: UserRole) => Promise<void>;
  signInDemo: (role: UserRole) => void;
  signOut: () => Promise<void>;
  updateUserRole: (role: UserRole) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser) {
        const fallbackProfile: UserProfile = {
          uid: fbUser.uid,
          email: fbUser.email || '',
          displayName: fbUser.displayName || 'BachelorBite User',
          role: 'customer',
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
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async (role: UserRole = 'customer') => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const fbUser = result.user;
      const newProfile: UserProfile = {
        uid: fbUser.uid,
        email: fbUser.email || '',
        displayName: fbUser.displayName || 'BachelorBite User',
        role,
        createdAt: new Date().toISOString(),
      };
      try {
        const userRef = doc(db, 'users', fbUser.uid);
        const userSnap = await getDoc(userRef);
        if (!userSnap.exists()) {
          await setDoc(userRef, newProfile);
          setUserProfile(newProfile);
        } else {
          setUserProfile(userSnap.data() as UserProfile);
        }
      } catch (firestoreError) {
        console.warn('Firestore profile sync skipped while offline:', firestoreError);
        setUserProfile(newProfile);
      }
    } catch (error) {
      console.error('Google Sign-In Error:', error);
      throw error;
    }
  };

  const signInDemo = (role: UserRole) => {
    // Demo user for instant testing without popup auth roadblocks
    const demoProfiles: Record<UserRole, UserProfile> = {
      customer: {
        uid: 'demo_customer_123',
        email: 'rahul.student@bachelorbite.com',
        displayName: 'Rahul Sharma (Student)',
        role: 'customer',
        phone: '+91 98765 43210',
        address: 'Room 402, Ganga Hostel, IIT Campus',
        createdAt: new Date().toISOString()
      },
      chef: {
        uid: 'demo_chef_123',
        email: 'sharma.kitchen@bachelorbite.com',
        displayName: 'Aunty Sharma (Home Chef)',
        role: 'chef',
        phone: '+91 91234 56789',
        address: 'B-12, Green Park Colony',
        createdAt: new Date().toISOString()
      },
      admin: {
        uid: 'demo_admin_123',
        email: 'admin@bachelorbite.com',
        displayName: 'Master Admin',
        role: 'admin',
        phone: '+91 99999 88888',
        address: 'BachelorBite HQ, Tech Park',
        createdAt: new Date().toISOString()
      }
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
    <AuthContext.Provider value={{ firebaseUser, userProfile, loading, signInWithGoogle, signInDemo, signOut, updateUserRole }}>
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
