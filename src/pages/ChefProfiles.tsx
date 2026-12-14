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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <button
          type="button"
          onClick={onClearSelectedChef}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#57534E] hover:text-[#1C1917] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to all Home Chefs
        </button>

        {/* Dedicated Chef Profile Header */}
        <div className="bg-white border border-[#E7E3DC] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5">
            <ImageFrame
              src={activeChef.image}
              alt={`${activeChef.name} — ${activeChef.kitchenName}`}
              fallbackTitle={activeChef.name}
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
              className="h-full"
            />
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
            <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-[#78716C]">
              <span className="inline-flex items-center gap-1 font-medium text-[#1F6E43]">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                FSSAI Verified · Lic. {activeChef.fssaiLicense}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums text-[#57534E]">
                <Star className="w-3.5 h-3.5 text-[#D9531E] fill-[#D9531E]" aria-hidden="true" />
                {activeChef.rating.toFixed(1)} ({activeChef.totalReviews} reviews)
              </span>
            </div>

            <div>
              <h1 className="font-display text-3xl font-semibold text-[#1C1917]">
                {activeChef.name}
              </h1>
              <p className="text-base font-medium text-[#D9531E] mt-1">
                {activeChef.kitchenName}
              </p>
              {activeChef.location && (
                <p className="inline-flex items-center gap-1.5 text-sm text-[#57534E] mt-2">
                  <MapPin className="w-4 h-4 text-[#78716C]" aria-hidden="true" />
                  {activeChef.location}
                </p>
              )}
            </div>

            <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
              {activeChef.bio}
            </p>

            <div className="pt-3 border-t border-[#E7E3DC] text-sm text-[#57534E]">
              <span className="font-semibold text-[#1C1917]">Kitchen Specialties: </span>
              {activeChef.specialties}
            </div>
          </div>
        </div>

        {/* Chef's Menu */}
        <div className="space-y-6">
          <SectionHeader
            kicker="Kitchen Menu"
            title={`Meals by ${activeChef.name}`}
            subtitle="Order individually or add to your cart for lunch and dinner delivery."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <SectionHeader
        kicker="Verified Home Kitchens"
        title="Meet Our Home Chefs"
        subtitle="Passionate neighborhood cooks preparing hygienic, balanced meals with family recipes and FSSAI certification."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {chefs.map((chef) => (
          <ChefHighlightCard
            key={chef.chefId}
            chef={chef}
            onViewProfile={onSelectChef}
          />
        ))}
      </div>
    </div>
  );
};
