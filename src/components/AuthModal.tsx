/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, UtensilsCrossed, Shield, ChefHat, User as UserIcon, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { signInWithGoogle, signInDemo } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>('customer');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleGoogleAuth = async () => {
    try {
      setLoading(true);
      await signInWithGoogle(selectedRole);
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (role: UserRole) => {
    signInDemo(role);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl text-stone-400 hover:bg-stone-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-3 mb-8">
          <div className="w-16 h-16 bg-gradient-to-tr from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center text-white mx-auto shadow-lg shadow-orange-500/25">
            <UtensilsCrossed className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-extrabold text-stone-900">Welcome to BachelorBite</h3>
          <p className="text-sm text-stone-500">"Ghar Jaisa Khana, Har Din." Choose your role & sign in</p>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-3 gap-2 p-1.5 bg-stone-100 rounded-2xl mb-6">
          <button
            onClick={() => setSelectedRole('customer')}
            className={`py-2 rounded-xl text-xs font-extrabold transition flex flex-col items-center gap-1 ${
              selectedRole === 'customer' ? 'bg-white text-orange-600 shadow-sm' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <UserIcon className="w-4 h-4" />
            Customer
          </button>
          <button
            onClick={() => setSelectedRole('chef')}
            className={`py-2 rounded-xl text-xs font-extrabold transition flex flex-col items-center gap-1 ${
              selectedRole === 'chef' ? 'bg-white text-orange-600 shadow-sm' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <ChefHat className="w-4 h-4" />
            Home Chef
          </button>
          <button
            onClick={() => setSelectedRole('admin')}
            className={`py-2 rounded-xl text-xs font-extrabold transition flex flex-col items-center gap-1 ${
              selectedRole === 'admin' ? 'bg-white text-orange-600 shadow-sm' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Shield className="w-4 h-4" />
            Admin
          </button>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleGoogleAuth}
            disabled={loading}
            className="w-full py-3.5 px-4 bg-white border-2 border-stone-200 hover:border-orange-500 rounded-2xl font-bold text-stone-700 flex items-center justify-center gap-3 transition shadow-sm"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.19v3.15C3.17 21.36 7.22 24 12 24z"/>
              <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.19C.43 8.1 0 9.8 0 12s.43 3.9 1.19 5.42l4.09-3.15z"/>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.22 0 3.17 2.64 1.19 6.58l4.09 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
            </svg>
            Continue with Google ({selectedRole})
          </button>

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-stone-200"></div>
            <span className="flex-shrink mx-4 text-xs text-stone-400 uppercase font-semibold">Or Instant Demo Login</span>
            <div className="flex-grow border-t border-stone-200"></div>
          </div>

          <button
            onClick={() => handleDemoLogin(selectedRole)}
            className="w-full py-3.5 bg-orange-600 hover:bg-orange-700 text-white rounded-2xl font-bold text-sm shadow-lg shadow-orange-600/25 transition flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Instant Demo Access as {selectedRole.toUpperCase()}
          </button>
        </div>

        <p className="text-center text-xs text-stone-400 mt-6">
          By signing in, you agree to BachelorBite's Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
};
