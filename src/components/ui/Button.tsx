/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#D9531E] text-white hover:bg-[#B84315] active:scale-[0.99] border border-transparent',
  secondary:
    'bg-[#1C1917] text-white hover:bg-[#292524] active:scale-[0.99] border border-transparent',
  outline:
    'bg-white text-[#1C1917] border border-[#D6D0C6] hover:border-[#1C1917] hover:bg-[#FAF9F7]',
  ghost:
    'bg-transparent text-[#57534E] hover:text-[#1C1917] hover:bg-[#F3F0EB] border border-transparent',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-xs font-semibold rounded-lg gap-1.5',
  md: 'min-h-[44px] px-5 py-2.5 text-sm font-semibold rounded-lg gap-2',
  lg: 'min-h-[48px] px-7 py-3 text-sm font-semibold rounded-lg gap-2',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  children,
  ...props
}) => {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
        variantClasses[variant]
      } ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
