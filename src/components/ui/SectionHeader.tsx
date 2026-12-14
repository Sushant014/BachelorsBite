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
    <div className="space-y-1.5">
      <div className="flex items-end justify-between gap-3">
        <div className="space-y-0.5 min-w-0">
          {kicker && (
            <p className="text-[11px] font-semibold text-[#D9531E] tracking-wide">
              {kicker}
            </p>
          )}
          <h2 className="font-display text-xl font-semibold text-[#1C1917] tracking-tight leading-snug">
            {title}
          </h2>
        </div>

        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="min-h-[36px] inline-flex items-center gap-1 text-xs font-semibold text-[#D9531E] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{actionLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {subtitle && (
        <p className="text-xs text-[#57534E] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
