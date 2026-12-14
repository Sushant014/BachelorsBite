/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { ChevronRight, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Meal } from '../types';
import { Button, MealCard } from '../components/ui';

export type ExploreCategoryTab =
  | 'All Meals'
  | 'North Indian'
  | 'South Indian'
  | 'Daily Thali'
  | 'Breakfast'
  | 'Healthy Meals'
  | 'Snacks'
  | 'Desserts';

const CATEGORY_TABS: ExploreCategoryTab[] = [
  'All Meals',
  'North Indian',
  'South Indian',
  'Daily Thali',
  'Breakfast',
  'Healthy Meals',
  'Snacks',
  'Desserts',
];

interface ExploreMealsProps {
  onSelectMeal: (meal: Meal) => void;
  onNavigateHome: () => void;
  initialSearchQuery?: string;
  initialCategory?: string;
  initialCuisine?: string;
}

function resolveInitialCategoryTab(category?: string, cuisine?: string): ExploreCategoryTab {
  if (cuisine === 'North Indian') return 'North Indian';
  if (cuisine === 'South Indian') return 'South Indian';
  if (category === 'Thali' || category === 'Daily Thali') return 'Daily Thali';
  if (category === 'Breakfast') return 'Breakfast';
  if (category === 'Healthy' || category === 'Healthy Meals') return 'Healthy Meals';
  if (category === 'Snacks') return 'Snacks';
  if (category === 'Desserts' || category === 'Sweets') return 'Desserts';
  return 'All Meals';
}

export const ExploreMeals: React.FC<ExploreMealsProps> = ({
  onSelectMeal,
  onNavigateHome,
  initialSearchQuery = '',
  initialCategory = 'All',
  initialCuisine = 'All',
}) => {
  const { meals, mealsSource, mealsLoading, addToCart } = useMarketplace();

  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [selectedCategory, setSelectedCategory] = useState<ExploreCategoryTab>(() =>
    resolveInitialCategoryTab(initialCategory, initialCuisine)
  );
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [dietFilter, setDietFilter] = useState<'All' | 'Veg' | 'Non-Veg'>('All');
  const [minRating, setMinRating] = useState<number>(0);
  const [availabilityFilter, setAvailabilityFilter] = useState<'All' | 'Available' | 'Unavailable'>('All');
  const [sortBy, setSortBy] = useState<'popularity' | 'price-asc' | 'price-desc' | 'rating'>('popularity');
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);

  useEffect(() => {
    setSearchQuery(initialSearchQuery);
  }, [initialSearchQuery]);

  useEffect(() => {
    setSelectedCategory(resolveInitialCategoryTab(initialCategory, initialCuisine));
  }, [initialCategory, initialCuisine]);

  const filteredMeals = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const parsedMin = minPrice.trim() !== '' ? Number(minPrice) : null;
    const parsedMax = maxPrice.trim() !== '' ? Number(maxPrice) : null;

    return meals
      .filter((meal) => {
        if (selectedCategory === 'North Indian' && meal.cuisine !== 'North Indian') return false;
        if (selectedCategory === 'South Indian' && meal.cuisine !== 'South Indian') return false;
        if (selectedCategory === 'Daily Thali' && meal.category !== 'Thali') return false;
        if (selectedCategory === 'Breakfast' && meal.category !== 'Breakfast') return false;
        if (selectedCategory === 'Healthy Meals' && meal.category !== 'Healthy') return false;
        if (selectedCategory === 'Snacks' && meal.category !== 'Snacks') return false;
        if (
          selectedCategory === 'Desserts' &&
          meal.category !== 'Desserts' &&
          meal.category !== 'Sweets'
        ) {
          return false;
        }

        if (query) {
          const matchesTitle = meal.title.toLowerCase().includes(query);
          const matchesChef = meal.chefName.toLowerCase().includes(query);
          const matchesCategory = meal.category.toLowerCase().includes(query);
          const matchesCuisine = (meal.cuisine || '').toLowerCase().includes(query);
          const matchesDescription = meal.description.toLowerCase().includes(query);
          const matchesIngredients = (meal.ingredients || []).some((ing) =>
            ing.toLowerCase().includes(query)
          );
          if (
            !matchesTitle &&
            !matchesChef &&
            !matchesCategory &&
            !matchesCuisine &&
            !matchesDescription &&
            !matchesIngredients
          ) {
            return false;
          }
        }

        if (parsedMin !== null && !Number.isNaN(parsedMin) && meal.price < parsedMin) return false;
        if (parsedMax !== null && !Number.isNaN(parsedMax) && meal.price > parsedMax) return false;

        if (dietFilter === 'Veg' && meal.dietaryType === 'Non-Veg') return false;
        if (dietFilter === 'Non-Veg' && meal.dietaryType !== 'Non-Veg') return false;

        if (minRating > 0 && meal.rating < minRating) return false;

        if (availabilityFilter === 'Available' && !meal.isAvailable) return false;
        if (availabilityFilter === 'Unavailable' && meal.isAvailable) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating || b.reviewsCount - a.reviewsCount;
        return b.reviewsCount - a.reviewsCount;
      });
  }, [
    meals,
    searchQuery,
    selectedCategory,
    minPrice,
    maxPrice,
    dietFilter,
    minRating,
    availabilityFilter,
    sortBy,
  ]);

  const sheetFilterCount = [
    minPrice.trim() !== '',
    maxPrice.trim() !== '',
    dietFilter !== 'All',
    minRating > 0,
    availabilityFilter !== 'All',
    sortBy !== 'popularity',
  ].filter(Boolean).length;

  const totalActiveFilters =
    sheetFilterCount + (selectedCategory !== 'All Meals' ? 1 : 0) + (searchQuery.trim() ? 1 : 0);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All Meals');
    setMinPrice('');
    setMaxPrice('');
    setDietFilter('All');
    setMinRating(0);
    setAvailabilityFilter('All');
    setSortBy('popularity');
  };

  return (
    <div className="bg-[#FAF9F7] min-h-[75dvh]">
      {/* Mobile Page Header, Search & Category Strip */}
      <section className="border-b border-[#E7E3DC] bg-white px-4 pt-4 pb-3 space-y-3.5">
        {/* Compact Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1 text-[11px] text-[#78716C]">
          <button
            type="button"
            onClick={onNavigateHome}
            className="hover:text-[#D9531E] cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="w-3 h-3 text-[#D6D0C6]" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setSelectedCategory('All Meals')}
            className={`cursor-pointer ${
              selectedCategory === 'All Meals' ? 'text-[#1C1917] font-semibold' : 'hover:text-[#D9531E]'
            }`}
          >
            Explore Meals
          </button>
          {selectedCategory !== 'All Meals' && (
            <>
              <ChevronRight className="w-3 h-3 text-[#D6D0C6]" aria-hidden="true" />
              <span className="text-[#1C1917] font-semibold">{selectedCategory}</span>
            </>
          )}
        </nav>

        <div className="space-y-1">
          <h1 className="font-display text-2xl font-semibold text-[#1C1917] tracking-tight">
            Explore Homemade Meals
          </h1>
          <p className="text-xs text-[#57534E] leading-relaxed">
            Discover fresh, delicious meals prepared by local home chefs.
          </p>
          <p className="text-[11px] text-[#78716C]">
            {mealsSource === 'firestore'
              ? 'Live Firestore catalog'
              : 'Sample development catalog · Firestore-ready'}
          </p>
        </div>

        {/* Dynamic Search Bar */}
        <div className="relative">
          <label htmlFor="explore-meal-search" className="sr-only">
            Search meals by name, chef name, or category
          </label>
          <Search
            className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="explore-meal-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dish, chef, or category..."
            className="w-full min-h-[44px] pl-10 pr-10 py-2 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm text-[#1C1917] placeholder:text-[#78716C] focus:bg-white focus:border-[#D9531E] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center text-[#78716C] hover:text-[#1C1917] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Horizontal Swipeable 8 Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Meal categories"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = selectedCategory === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(tab)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#D9531E] text-white'
                    : 'bg-[#FAF9F7] text-[#57534E] border border-[#E7E3DC] hover:border-[#D6D0C6]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </section>

      {/* Filter Bar + Results List */}
      <section className="px-4 py-4 space-y-4">
        {/* Compact Action Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setIsFilterSheetOpen(true)}
              className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border whitespace-nowrap cursor-pointer ${
                sheetFilterCount > 0
                  ? 'bg-[#FDF3EE] border-[#D9531E] text-[#D9531E]'
                  : 'bg-white border-[#D6D0C6] text-[#1C1917]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              Filters & Sort
              {sheetFilterCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-[#D9531E] text-white text-[10px] leading-none tabular-nums">
                  {sheetFilterCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setDietFilter((prev) => (prev === 'Veg' ? 'All' : 'Veg'))}
              className={`min-h-[40px] px-3 rounded-xl text-xs font-semibold border whitespace-nowrap cursor-pointer transition-colors ${
                dietFilter === 'Veg'
                  ? 'bg-[#1F6E43] border-[#1F6E43] text-white'
                  : 'bg-white border-[#D6D0C6] text-[#57534E]'
              }`}
            >
              Pure Veg
            </button>

            {totalActiveFilters > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="min-h-[40px] px-2.5 text-xs font-semibold text-[#D9531E] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Result Count */}
        <p className="text-xs text-[#57534E] tabular-nums">
          {mealsLoading ? (
            'Loading homemade meals...'
          ) : (
            <>
              Showing <strong className="text-[#1C1917]">{filteredMeals.length}</strong> of{' '}
              {meals.length} homemade meals
            </>
          )}
        </p>

        {/* Loading / Empty / Cards */}
        {mealsLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E7E3DC] rounded-2xl overflow-hidden animate-pulse"
              >
                <div className="aspect-[16/10] bg-[#F3F0EB]" />
                <div className="p-4 space-y-2.5">
                  <div className="h-3 bg-[#F3F0EB] rounded w-1/2" />
                  <div className="h-5 bg-[#F3F0EB] rounded w-3/4" />
                  <div className="h-3 bg-[#F3F0EB] rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredMeals.length === 0 ? (
          <div className="bg-white border border-[#E7E3DC] rounded-2xl py-12 px-5 text-center space-y-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#FDF3EE] text-[#D9531E] flex items-center justify-center mx-auto">
              <Search className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                No meals match your filters
              </h2>
              <p className="text-xs text-[#57534E] leading-relaxed">
                {searchQuery
                  ? `No dishes found for “${searchQuery}” with the active filters.`
                  : 'Try adjusting your price range, dietary preference, or rating filter.'}
              </p>
            </div>
            <div className="pt-1">
              <Button size="md" className="min-h-[44px] rounded-xl" onClick={clearAllFilters}>
                Clear All Filters
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMeals.map((meal) => (
              <MealCard
                key={meal.mealId}
                meal={meal}
                onSelect={onSelectMeal}
                onAddToCart={(selected) => addToCart(selected, 'One-Time', 1)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Mobile Filters & Sort Bottom Sheet */}
      {isFilterSheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Filter and sort meals"
        >
          <div
            className="fixed inset-0 bg-[#1C1917]/50 backdrop-blur-[2px]"
            onClick={() => setIsFilterSheetOpen(false)}
          />
          <div className="relative w-full max-w-[430px] bg-white rounded-t-3xl shadow-2xl max-h-[86dvh] flex flex-col overflow-hidden">
            {/* Drag Handle */}
            <div className="pt-2.5 pb-1 flex justify-center">
              <span className="w-10 h-1 rounded-full bg-[#D6D0C6]" aria-hidden="true" />
            </div>

            {/* Header */}
            <div className="px-4 py-2.5 border-b border-[#E7E3DC] flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#1C1917]">
                  Filters & Sort
                </h2>
                <p className="text-[11px] text-[#78716C] tabular-nums">
                  {filteredMeals.length} meals matching
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsFilterSheetOpen(false)}
                aria-label="Close filters"
                className="w-11 h-11 rounded-xl text-[#57534E] hover:bg-[#F3F0EB] inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filter Controls */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
              {/* Sort By */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#1C1917]">Sort by</p>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'popularity', label: 'Popularity' },
                      { id: 'price-asc', label: 'Price: Low to High' },
                      { id: 'price-desc', label: 'Price: High to Low' },
                      { id: 'rating', label: 'Rating: High to Low' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSortBy(opt.id)}
                      className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-semibold border text-left transition-colors cursor-pointer ${
                        sortBy === opt.id
                          ? 'bg-[#FDF3EE] border-[#D9531E] text-[#D9531E]'
                          : 'bg-[#FAF9F7] border-[#E7E3DC] text-[#57534E]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dietary Preference */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#1C1917]">Dietary preference</p>
                <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F3F0EB] rounded-xl border border-[#E7E3DC]">
                  {(['All', 'Veg', 'Non-Veg'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setDietFilter(option)}
                      className={`min-h-[40px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        dietFilter === option
                          ? option === 'Non-Veg'
                            ? 'bg-[#B91C1C] text-white'
                            : option === 'Veg'
                              ? 'bg-[#1F6E43] text-white'
                              : 'bg-white text-[#1C1917] shadow-xs'
                          : 'text-[#57534E]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Min & Max Price */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#1C1917]">Price range (INR)</p>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="number"
                    min={0}
                    step={10}
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="Min ₹"
                    aria-label="Minimum price in INR"
                    className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm text-[#1C1917] tabular-nums focus:bg-white focus:border-[#D9531E]"
                  />
                  <input
                    type="number"
                    min={0}
                    step={10}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="Max ₹"
                    aria-label="Maximum price in INR"
                    className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm text-[#1C1917] tabular-nums focus:bg-white focus:border-[#D9531E]"
                  />
                </div>
              </div>

              {/* Minimum Rating */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#1C1917]">Minimum rating</p>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { value: 0, label: 'Any' },
                    { value: 4.5, label: '4.5 ★' },
                    { value: 4.7, label: '4.7 ★' },
                    { value: 4.8, label: '4.8 ★' },
                  ].map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setMinRating(item.value)}
                      className={`min-h-[40px] rounded-xl text-xs font-semibold border tabular-nums cursor-pointer ${
                        minRating === item.value
                          ? 'bg-[#FDF3EE] border-[#D9531E] text-[#D9531E]'
                          : 'bg-[#FAF9F7] border-[#E7E3DC] text-[#57534E]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#1C1917]">Meal availability</p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'All', label: 'All meals' },
                      { id: 'Available', label: 'Available' },
                      { id: 'Unavailable', label: 'Sold out' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAvailabilityFilter(opt.id)}
                      className={`min-h-[40px] px-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                        availabilityFilter === opt.id
                          ? 'bg-[#FDF3EE] border-[#D9531E] text-[#D9531E]'
                          : 'bg-[#FAF9F7] border-[#E7E3DC] text-[#57534E]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Pinned Sheet Footer */}
            <div className="p-4 border-t border-[#E7E3DC] bg-white pb-[calc(1rem+env(safe-area-inset-bottom))] grid grid-cols-2 gap-2.5">
              <Button
                variant="outline"
                fullWidth
                className="min-h-[46px] rounded-xl"
                onClick={clearAllFilters}
              >
                Clear All
              </Button>
              <Button
                fullWidth
                className="min-h-[46px] rounded-xl"
                onClick={() => setIsFilterSheetOpen(false)}
              >
                Show {filteredMeals.length} Meals
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
