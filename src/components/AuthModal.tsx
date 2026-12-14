/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  AlertCircle,
  ChefHat,
  Shield,
  User as UserIcon,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { getAuthErrorMessage, useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { Button } from './ui';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { signInWithGoogle, signInDemo } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>('customer');
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGoogleAuth = async () => {
    try {
      setAuthError(null);
      setLoading(true);
      await signInWithGoogle(selectedRole);
      onClose();
    } catch (error) {
      setAuthError(getAuthErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (role: UserRole) => {
    setAuthError(null);
    signInDemo(role);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1C1917]/55 backdrop-blur-xs flex items-end justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Login or register"
    >
      <div className="w-full max-w-[430px] bg-white rounded-t-3xl p-5 pb-8 shadow-2xl space-y-5">
        <div className="w-10 h-1.5 bg-[#D6D0C6] rounded-full mx-auto -mt-1" />

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#D9531E] text-white flex items-center justify-center shrink-0">
              <UtensilsCrossed className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                Welcome to BachelorBite
              </h2>
              <p className="text-xs text-[#78716C]">Ghar Jaisa Khana, Har Din.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setAuthError(null);
              onClose();
            }}
            aria-label="Close sign in"
            className="min-h-[44px] min-w-[44px] -mt-1 -mr-1 inline-flex items-center justify-center rounded-xl text-[#57534E] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F3F0EB] rounded-xl border border-[#E7E3DC]">
          {(
            [
              { id: 'customer', label: 'Customer', Icon: UserIcon },
              { id: 'chef', label: 'Home Chef', Icon: ChefHat },
              { id: 'admin', label: 'Admin', Icon: Shield },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedRole(id)}
              className={`min-h-[48px] py-2 rounded-lg text-xs font-semibold transition-colors flex flex-col items-center justify-center gap-1 cursor-pointer ${
                selectedRole === id
                  ? 'bg-white text-[#D9531E] shadow-xs'
                  : 'text-[#57534E]'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        {authError && (
          <div
            role="alert"
            className="bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] rounded-xl p-3.5 text-xs leading-relaxed flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{authError}</span>
          </div>
        )}

        <div className="space-y-3">
          <button
            type="button"
            onClick={handleGoogleAuth}
            disabled={loading}
            className="w-full min-h-[48px] px-4 bg-white border border-[#D6D0C6] hover:border-[#1C1917] rounded-xl font-semibold text-sm text-[#1C1917] flex items-center justify-center gap-3 transition-colors cursor-pointer disabled:opacity-50"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.19v3.15C3.17 21.36 7.22 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.19C.43 8.1 0 9.8 0 12s.43 3.9 1.19 5.42l4.09-3.15z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.22 0 3.17 2.64 1.19 6.58l4.09 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
              />
            </svg>
            {loading ? 'Signing in with Google...' : 'Continue with Google'}
          </button>

          <Button
            size="lg"
            fullWidth
            className="rounded-xl"
            onClick={() => handleDemoLogin(selectedRole)}
          >
            Quick Demo Access ({selectedRole})
          </Button>
        </div>

        <p className="text-center text-[11px] text-[#78716C]">
          By continuing, you agree to BachelorBite’s Terms & Privacy Policy.
        </p>
      </div>
    </div>
  );
};
