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
  const [showMobileFilters, setShowMobileFilters] = useState(false);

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
        // Category filter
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

        // Dynamic search across meal name, chef name, category, cuisine, ingredients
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

        // Min & Max price
        if (parsedMin !== null && !Number.isNaN(parsedMin) && meal.price < parsedMin) return false;
        if (parsedMax !== null && !Number.isNaN(parsedMax) && meal.price > parsedMax) return false;

        // Veg / Non-Veg filter
        if (dietFilter === 'Veg' && meal.dietaryType === 'Non-Veg') return false;
        if (dietFilter === 'Non-Veg' && meal.dietaryType !== 'Non-Veg') return false;

        // Rating filter
        if (minRating > 0 && meal.rating < minRating) return false;

        // Availability filter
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

  const activeFilterCount = [
    selectedCategory !== 'All Meals',
    Boolean(searchQuery.trim()),
    minPrice.trim() !== '',
    maxPrice.trim() !== '',
    dietFilter !== 'All',
    minRating > 0,
    availabilityFilter !== 'All',
  ].filter(Boolean).length;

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
    <div className="bg-[#FAF9F7] min-h-[70vh]">
      {/* Page Header & Breadcrumb */}
      <section className="border-b border-[#E7E3DC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs text-[#78716C]">
            <button
              type="button"
              onClick={onNavigateHome}
              className="hover:text-[#D9531E] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#D6D0C6]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setSelectedCategory('All Meals')}
              className={`transition-colors cursor-pointer ${
                selectedCategory === 'All Meals'
                  ? 'text-[#1C1917] font-semibold'
                  : 'hover:text-[#D9531E]'
              }`}
            >
              Explore Meals
            </button>
            {selectedCategory !== 'All Meals' && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-[#D6D0C6]" aria-hidden="true" />
                <span className="text-[#1C1917] font-semibold">{selectedCategory}</span>
              </>
            )}
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight">
                Explore Homemade Meals
              </h1>
              <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
                Discover fresh, delicious meals prepared by local home chefs.
              </p>
              <p className="text-xs text-[#78716C] pt-0.5">
                {mealsSource === 'firestore'
                  ? 'Live Firestore catalog'
                  : 'Sample development catalog · Structured for Cloud Firestore'}
              </p>
            </div>

            {/* Dynamic Search Input */}
            <div className="w-full lg:w-[400px]">
              <label htmlFor="explore-meal-search" className="sr-only">
                Search meals by name, chef name, or category
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="explore-meal-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by meal name, chef, or category..."
                  className="w-full min-h-[46px] pl-10 pr-10 py-2.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-lg text-sm text-[#1C1917] placeholder:text-[#78716C] focus:bg-white focus:border-[#D9531E] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#78716C] hover:text-[#1C1917] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* 8 Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Meal categories"
            className="flex items-center gap-2 overflow-x-auto pt-2 pb-1"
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
                  className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#D9531E] text-white'
                      : 'bg-[#FAF9F7] text-[#57534E] border border-[#E7E3DC] hover:border-[#D6D0C6] hover:text-[#1C1917]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content: Advanced Filters + Results Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        {/* Mobile Filter Toggle + Sort Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowMobileFilters((prev) => !prev)}
              aria-expanded={showMobileFilters}
              className="lg:hidden min-h-[40px] px-3.5 py-2 rounded-lg bg-white border border-[#D6D0C6] text-xs font-semibold text-[#1C1917] inline-flex items-center gap-2 cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#D9531E]" aria-hidden="true" />
              Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
            </button>

            <p className="text-sm text-[#57534E] tabular-nums">
              {mealsLoading ? (
                'Loading meals...'
              ) : (
                <>
                  Showing <strong className="text-[#1C1917]">{filteredMeals.length}</strong> of{' '}
                  {meals.length} homemade meals
                </>
              )}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="min-h-[40px] px-3 py-2 text-xs font-semibold text-[#D9531E] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Clear All Filters
              </button>
            )}

            <div className="flex items-center gap-2">
              <label htmlFor="explore-sort-select" className="text-xs font-medium text-[#78716C] hidden sm:inline">
                Sort by
              </label>
              <select
                id="explore-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="min-h-[40px] px-3.5 py-2 bg-white border border-[#D6D0C6] rounded-lg text-xs font-semibold text-[#1C1917] focus:border-[#D9531E]"
              >
                <option value="popularity">Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Rating: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Advanced Filter Panel (Always visible on desktop, collapsible on mobile) */}
        <div
          className={`${
            showMobileFilters ? 'block' : 'hidden'
          } lg:block bg-white border border-[#E7E3DC] rounded-xl p-5`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 items-end">
            {/* Min & Max Price */}
            <div className="lg:col-span-3 space-y-1.5">
              <p className="text-xs font-semibold text-[#57534E]">Price range (INR)</p>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={0}
                  step={10}
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="Min ₹"
                  aria-label="Minimum price in INR"
                  className="w-full min-h-[40px] px-3 py-2 bg-[#FAF9F7] border border-[#D6D0C6] rounded-lg text-xs text-[#1C1917] tabular-nums focus:bg-white focus:border-[#D9531E]"
                />
                <input
                  type="number"
                  min={0}
                  step={10}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Max ₹"
                  aria-label="Maximum price in INR"
                  className="w-full min-h-[40px] px-3 py-2 bg-[#FAF9F7] border border-[#D6D0C6] rounded-lg text-xs text-[#1C1917] tabular-nums focus:bg-white focus:border-[#D9531E]"
                />
              </div>
            </div>

            {/* Veg / Non-Veg */}
            <div className="lg:col-span-3 space-y-1.5">
              <p className="text-xs font-semibold text-[#57534E]">Dietary preference</p>
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#F3F0EB] rounded-lg border border-[#E7E3DC]">
                {(['All', 'Veg', 'Non-Veg'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setDietFilter(option)}
                    className={`min-h-[34px] px-2 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      dietFilter === option
                        ? option === 'Non-Veg'
                          ? 'bg-[#B91C1C] text-white'
                          : option === 'Veg'
                            ? 'bg-[#1F6E43] text-white'
                            : 'bg-white text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Rating */}
            <div className="lg:col-span-2 space-y-1.5">
              <label htmlFor="explore-rating-filter" className="block text-xs font-semibold text-[#57534E]">
                Minimum rating
              </label>
              <select
                id="explore-rating-filter"
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="w-full min-h-[40px] px-3 py-2 bg-[#FAF9F7] border border-[#D6D0C6] rounded-lg text-xs font-semibold text-[#1C1917] focus:bg-white focus:border-[#D9531E]"
              >
                <option value={0}>All ratings</option>
                <option value={4.5}>4.5 ★ & above</option>
                <option value={4.7}>4.7 ★ & above</option>
                <option value={4.8}>4.8 ★ & above</option>
              </select>
            </div>

            {/* Availability */}
            <div className="lg:col-span-2 space-y-1.5">
              <label htmlFor="explore-availability-filter" className="block text-xs font-semibold text-[#57534E]">
                Availability
              </label>
              <select
                id="explore-availability-filter"
                value={availabilityFilter}
                onChange={(e) =>
                  setAvailabilityFilter(e.target.value as 'All' | 'Available' | 'Unavailable')
                }
                className="w-full min-h-[40px] px-3 py-2 bg-[#FAF9F7] border border-[#D6D0C6] rounded-lg text-xs font-semibold text-[#1C1917] focus:bg-white focus:border-[#D9531E]"
              >
                <option value="All">All meals</option>
                <option value="Available">Available today</option>
                <option value="Unavailable">Currently unavailable</option>
              </select>
            </div>

            {/* Clear All Filters Button */}
            <div className="lg:col-span-2">
              <Button
                variant="outline"
                size="sm"
                fullWidth
                onClick={clearAllFilters}
                disabled={activeFilterCount === 0 && sortBy === 'popularity'}
              >
                Clear All Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {mealsLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E7E3DC] rounded-xl overflow-hidden animate-pulse"
              >
                <div className="aspect-[4/3] bg-[#F3F0EB]" />
                <div className="p-5 space-y-3">
                  <div className="h-3 bg-[#F3F0EB] rounded w-1/2" />
                  <div className="h-5 bg-[#F3F0EB] rounded w-3/4" />
                  <div className="h-3 bg-[#F3F0EB] rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredMeals.length === 0 ? (
          /* Attractive Empty-Search State */
          <div className="bg-white border border-[#E7E3DC] rounded-xl py-16 px-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#FDF3EE] text-[#D9531E] flex items-center justify-center mx-auto">
              <Search className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5 max-w-md mx-auto">
              <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                No homemade meals match your filters
              </h2>
              <p className="text-sm text-[#57534E] leading-relaxed">
                {searchQuery
                  ? `We couldn’t find any dishes matching “${searchQuery}” with the current filters.`
                  : 'Try widening your price range, dietary preference, or rating filter to see more dishes from local home chefs.'}
              </p>
            </div>
            <div className="pt-2">
              <Button onClick={clearAllFilters}>Clear All Filters</Button>
            </div>
          </div>
        ) : (
          /* Responsive Food Cards Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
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
    </div>
  );
};
