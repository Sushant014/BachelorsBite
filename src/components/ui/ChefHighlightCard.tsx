/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, MapPin, Star } from 'lucide-react';
import { ChefProfile } from '../../types';
import { ImageFrame } from './ImageFrame';

interface ChefHighlightCardProps {
  chef: ChefProfile;
  onViewProfile: (chef: ChefProfile) => void;
}

export const ChefHighlightCard: React.FC<ChefHighlightCardProps> = ({ chef, onViewProfile }) => {
  return (
    <article className="bg-white border border-[#E7E3DC] rounded-2xl overflow-hidden flex flex-col">
      <ImageFrame
        src={chef.image}
        alt={`${chef.name} — ${chef.kitchenName}`}
        fallbackTitle={chef.name}
        aspectClass="aspect-[16/10]"
      />

      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#1F6E43]">FSSAI Verified</span>
            <span className="inline-flex items-center gap-1 tabular-nums font-semibold text-[#1C1917]">
              <Star className="w-3.5 h-3.5 text-[#D9531E] fill-[#D9531E]" aria-hidden="true" />
              {chef.rating.toFixed(1)}
              <span className="text-[#78716C] font-normal">({chef.totalReviews})</span>
            </span>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-[#1C1917] leading-snug">
              {chef.name}
            </h3>
            <p className="text-xs font-medium text-[#D9531E] mt-0.5">{chef.kitchenName}</p>
            {chef.location && (
              <p className="inline-flex items-center gap-1 text-xs text-[#78716C] mt-1">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {chef.location}
              </p>
            )}
          </div>

          <p className="text-xs text-[#57534E] leading-relaxed line-clamp-2">{chef.bio}</p>

          <p className="text-xs text-[#78716C]">
            <span className="font-semibold text-[#57534E]">Specialties:</span> {chef.specialties}
          </p>
        </div>

        <div className="pt-3 border-t border-[#E7E3DC] flex items-center justify-between gap-3">
          <span className="text-[11px] text-[#78716C] tabular-nums truncate">
            Lic. {chef.fssaiLicense}
          </span>
          <button
            type="button"
            onClick={() => onViewProfile(chef)}
            className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold bg-[#FAF9F7] text-[#1C1917] border border-[#D6D0C6] active:border-[#D9531E] active:text-[#D9531E] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Profile
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};
