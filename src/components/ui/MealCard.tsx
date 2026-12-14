/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Check, Plus, Star } from 'lucide-react';
import { Meal } from '../../types';
import { ImageFrame } from './ImageFrame';

interface MealCardProps {
  meal: Meal;
  onSelect: (meal: Meal) => void;
  onAddToCart: (meal: Meal) => boolean | void;
}

export const MealCard: React.FC<MealCardProps> = ({ meal, onSelect, onAddToCart }) => {
  const [justAdded, setJustAdded] = useState(false);

  const isNonVeg = meal.dietaryType === 'Non-Veg';

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!meal.isAvailable) return;
    const added = onAddToCart(meal);
    if (added !== false) {
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 1400);
    }
  };

  return (
    <article
      className={`group bg-white border border-[#E7E3DC] rounded-xl overflow-hidden flex flex-col transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-md hover:border-[#D6D0C6] ${
        !meal.isAvailable ? 'opacity-90' : ''
      }`}
    >
      {/* Food Image */}
      <button
        type="button"
        onClick={() => onSelect(meal)}
        aria-label={`View details for ${meal.title}`}
        className="block w-full text-left cursor-pointer"
      >
        <ImageFrame
          src={meal.image}
          alt={meal.title}
          fallbackTitle={meal.title}
          aspectClass="aspect-[4/3]"
          imgClassName={`group-hover:scale-[1.03] ${!meal.isAvailable ? 'grayscale-[35%]' : ''}`}
        />
      </button>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          {/* Veg/Non-Veg indicator + Category + Rating as clean unboxed metadata */}
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-[#78716C]">
              <span
                className={`inline-flex items-center gap-1.5 font-semibold ${
                  isNonVeg ? 'text-[#B91C1C]' : 'text-[#1F6E43]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center shrink-0 ${
                    isNonVeg ? 'border-[#B91C1C]' : 'border-[#1F6E43]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isNonVeg ? 'bg-[#B91C1C]' : 'bg-[#1F6E43]'
                    }`}
                  />
                </span>
                {meal.dietaryType}
              </span>
              <span aria-hidden="true">·</span>
              <span>{meal.cuisine || meal.category}</span>
            </div>

            <span className="inline-flex items-center gap-1 tabular-nums font-medium text-[#57534E] shrink-0">
              <Star className="w-3.5 h-3.5 text-[#D9531E] fill-[#D9531E]" aria-hidden="true" />
              {meal.rating.toFixed(1)}
              <span className="text-[#78716C]">({meal.reviewsCount})</span>
            </span>
          </div>

          {/* Meal Name */}
          <h3 className="font-sans text-base font-semibold text-[#1C1917] leading-snug">
            <button
              type="button"
              onClick={() => onSelect(meal)}
              className="text-left hover:text-[#D9531E] transition-colors cursor-pointer"
            >
              {meal.title}
            </button>
          </h3>

          {/* Chef Name + Availability Status */}
          <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-xs">
            <span className="text-[#57534E] font-medium">By {meal.chefName}</span>
            <span aria-hidden="true" className="text-[#D6D0C6]">·</span>
            <span
              className={
                meal.isAvailable
                  ? 'text-[#1F6E43] font-medium'
                  : 'text-[#B91C1C] font-medium'
              }
            >
              {meal.isAvailable ? 'Available today' : 'Currently unavailable'}
            </span>
          </div>

          {/* Short Description */}
          <p className="text-sm text-[#57534E] line-clamp-2 leading-relaxed">
            {meal.description}
          </p>
        </div>

        {/* Price + Dual Action Footer */}
        <div className="pt-4 border-t border-[#E7E3DC] space-y-3">
          <div className="flex items-baseline justify-between gap-2 tabular-nums">
            <div className="flex items-baseline gap-2">
              <span className="text-base font-bold text-[#1C1917]">₹{meal.price}</span>
              {meal.originalPrice && meal.originalPrice > meal.price && (
                <span className="text-xs text-[#78716C] line-through">₹{meal.originalPrice}</span>
              )}
            </div>
            <span className="text-xs text-[#78716C]">
              {meal.isAvailable ? meal.deliveryTime : 'Next batch soon'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onSelect(meal)}
              className="min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold bg-[#FAF9F7] text-[#1C1917] border border-[#D6D0C6] hover:border-[#1C1917] transition-colors whitespace-nowrap cursor-pointer"
            >
              View Details
            </button>

            <button
              type="button"
              onClick={handleQuickAdd}
              disabled={!meal.isAvailable}
              aria-disabled={!meal.isAvailable}
              className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1 whitespace-nowrap transition-[background-color,color] duration-150 ${
                !meal.isAvailable
                  ? 'bg-[#F3F0EB] text-[#78716C] border border-[#E7E3DC] cursor-not-allowed'
                  : justAdded
                    ? 'bg-[#1F6E43] text-white cursor-pointer'
                    : 'bg-[#D9531E] text-white hover:bg-[#B84315] cursor-pointer'
              }`}
            >
              {!meal.isAvailable ? (
                'Unavailable'
              ) : justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Added
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Add to Cart
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
