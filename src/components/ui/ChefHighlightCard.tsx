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
    <article className="bg-white border border-[#E7E3DC] rounded-xl overflow-hidden flex flex-col transition-[border-color,box-shadow] duration-200 hover:border-[#D6D0C6] hover:shadow-sm">
      <ImageFrame
        src={chef.image}
        alt={`${chef.name} — ${chef.kitchenName}`}
        fallbackTitle={chef.name}
        aspectClass="aspect-[4/3]"
      />

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-2.5">
          {/* Unboxed chef trust & rating metadata */}
          <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-xs text-[#78716C]">
            <span className="font-medium text-[#1F6E43]">FSSAI Verified</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums text-[#57534E]">
              <Star className="w-3 h-3 text-[#D9531E] fill-[#D9531E]" aria-hidden="true" />
              {chef.rating.toFixed(1)} ({chef.totalReviews} reviews)
            </span>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold text-[#1C1917] leading-snug">
              {chef.name}
            </h3>
            <p className="text-sm font-medium text-[#D9531E] mt-0.5">
              {chef.kitchenName}
            </p>
            {chef.location && (
              <p className="inline-flex items-center gap-1 text-xs text-[#78716C] mt-1">
                <MapPin className="w-3.5 h-3.5 text-[#78716C]" aria-hidden="true" />
                {chef.location}
              </p>
            )}
          </div>

          <p className="text-sm text-[#57534E] leading-relaxed line-clamp-2">
            {chef.bio}
          </p>

          <p className="text-xs text-[#78716C] pt-1">
            <span className="font-semibold text-[#57534E]">Specialties:</span> {chef.specialties}
          </p>
        </div>

        <div className="pt-4 border-t border-[#E7E3DC] flex items-center justify-between gap-4">
          <span className="text-xs text-[#78716C] tabular-nums">
            Lic. {chef.fssaiLicense}
          </span>
          <button
            type="button"
            onClick={() => onViewProfile(chef)}
            className="min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold bg-[#FAF9F7] text-[#1C1917] border border-[#D6D0C6] hover:border-[#D9531E] hover:text-[#D9531E] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Profile
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};
