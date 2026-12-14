/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight } from 'lucide-react';

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  kicker,
  title,
  subtitle,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div className="space-y-1.5 max-w-xl">
        {kicker && (
          <p className="text-xs font-medium text-[#D9531E] tracking-wide">
            {kicker}
          </p>
        )}
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1917] hover:text-[#D9531E] transition-colors whitespace-nowrap shrink-0 self-start sm:self-end py-1 group cursor-pointer"
        >
          <span className="border-b border-[#1C1917] group-hover:border-[#D9531E] pb-0.5 transition-colors">
            {actionLabel}
          </span>
          <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
};
