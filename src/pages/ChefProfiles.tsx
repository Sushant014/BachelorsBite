/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowLeft, MapPin, ShieldCheck, Star } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { ChefProfile, Meal } from '../types';
import { ChefHighlightCard, ImageFrame, MealCard, SectionHeader } from '../components/ui';

interface ChefProfilesProps {
  selectedChefId?: string | null;
  onSelectChef: (chef: ChefProfile) => void;
  onClearSelectedChef: () => void;
  onSelectMeal: (meal: Meal) => void;
}

export const ChefProfiles: React.FC<ChefProfilesProps> = ({
  selectedChefId,
  onSelectChef,
  onClearSelectedChef,
  onSelectMeal,
}) => {
  const { chefs, meals, addToCart } = useMarketplace();

  const activeChef = selectedChefId
    ? chefs.find((c) => c.chefId === selectedChefId) || null
    : null;

  if (activeChef) {
    const chefMeals = meals.filter((m) => m.chefId === activeChef.chefId);

    return (
      <div className="px-4 py-5 space-y-6">
        <button
          type="button"
          onClick={onClearSelectedChef}
          className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] hover:text-[#1C1917] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          All Home Chefs
        </button>

        {/* Dedicated Mobile Chef Profile Card */}
        <div className="bg-white border border-[#E7E3DC] rounded-2xl overflow-hidden">
          <ImageFrame
            src={activeChef.image}
            alt={`${activeChef.name} — ${activeChef.kitchenName}`}
            fallbackTitle={activeChef.name}
            aspectClass="aspect-[16/10]"
          />

          <div className="p-4 space-y-3">
            <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-[11px] text-[#78716C]">
              <span className="inline-flex items-center gap-1 font-medium text-[#1F6E43]">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                FSSAI {activeChef.fssaiLicense}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums text-[#57534E]">
                <Star className="w-3.5 h-3.5 text-[#D9531E] fill-[#D9531E]" aria-hidden="true" />
                {activeChef.rating.toFixed(1)} ({activeChef.totalReviews})
              </span>
            </div>

            <div>
              <h1 className="font-display text-2xl font-semibold text-[#1C1917]">
                {activeChef.name}
              </h1>
              <p className="text-sm font-medium text-[#D9531E] mt-0.5">
                {activeChef.kitchenName}
              </p>
              {activeChef.location && (
                <p className="inline-flex items-center gap-1 text-xs text-[#57534E] mt-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#78716C]" aria-hidden="true" />
                  {activeChef.location}
                </p>
              )}
            </div>

            <p className="text-xs text-[#57534E] leading-relaxed">{activeChef.bio}</p>

            <div className="pt-3 border-t border-[#E7E3DC] text-xs text-[#57534E]">
              <span className="font-semibold text-[#1C1917]">Specialties: </span>
              {activeChef.specialties}
            </div>
          </div>
        </div>

        {/* Chef's Menu */}
        <div className="space-y-4">
          <SectionHeader
            kicker="Kitchen Menu"
            title={`Meals by ${activeChef.name}`}
            subtitle="Order individually or add to your cart."
          />

          <div className="space-y-4">
            {chefMeals.map((meal) => (
              <MealCard
                key={meal.mealId}
                meal={meal}
                onSelect={onSelectMeal}
                onAddToCart={(selected) => addToCart(selected, 'One-Time')}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-5 space-y-5">
      <SectionHeader
        kicker="Verified Home Kitchens"
        title="Meet Our Home Chefs"
        subtitle="Neighborhood home cooks preparing hygienic, balanced meals with FSSAI verification."
      />

      <div className="space-y-4">
        {chefs.map((chef) => (
          <ChefHighlightCard key={chef.chefId} chef={chef} onViewProfile={onSelectChef} />
        ))}
      </div>
    </div>
  );
};
