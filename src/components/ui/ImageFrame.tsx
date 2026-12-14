/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface ImageFrameProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export const ImageFrame: React.FC<ImageFrameProps> = ({
  src,
  alt,
  fallbackTitle,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#F3F0EB] ${aspectClass} ${className}`}>
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F3F0EB] to-[#E7E3DC] text-[#57534E]">
          <UtensilsCrossed className="w-7 h-7 text-[#D9531E] mb-2.5" aria-hidden="true" />
          <span className="font-display text-base font-medium text-[#1C1917]">
            {fallbackTitle || alt}
          </span>
        </div>
      )}
    </div>
  );
};
