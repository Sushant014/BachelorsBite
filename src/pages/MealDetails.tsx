/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { ChefProfile, Meal } from '../types';
import { useMarketplace } from '../context/MarketplaceContext';
import { Button, ImageFrame } from '../components/ui';

interface MealDetailsProps {
  meal: Meal | null;
  setCurrentPage: (page: string) => void;
  onOpenCart: () => void;
  onViewChefProfile: (chef: ChefProfile) => void;
}

export const MealDetails: React.FC<MealDetailsProps> = ({
  meal,
  setCurrentPage,
  onOpenCart,
  onViewChefProfile,
}) => {
  const { chefs, addToCart, createSubscription } = useMarketplace();
  const [selectedPlan, setSelectedPlan] = useState<'One-Time' | 'Weekly (6 Days)' | 'Monthly (26 Days)'>('One-Time');
  const [quantity, setQuantity] = useState<number>(1);
  const [feedback, setFeedback] = useState<{ type: 'cart' | 'subscription'; message: string } | null>(null);

  useEffect(() => {
    setQuantity(1);
    setSelectedPlan('One-Time');
    setFeedback(null);
  }, [meal?.mealId]);

  if (!meal) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-2xl font-semibold text-[#1C1917]">No meal selected</h1>
        <p className="text-sm text-[#57534E]">
          Choose a dish from our Explore Meals catalog to view ingredients, chef details, and pricing.
        </p>
        <div className="pt-2">
          <Button onClick={() => setCurrentPage('explore')}>Explore Meals</Button>
        </div>
      </div>
    );
  }

  const chef = chefs.find((c) => c.chefId === meal.chefId) || null;
  const isNonVeg = meal.dietaryType === 'Non-Veg';
  const itemSubtotal = meal.price * quantity;
  const ingredients =
    meal.ingredients && meal.ingredients.length > 0
      ? meal.ingredients
      : ['Fresh seasonal vegetables', 'Whole spices', 'Cold-pressed oil', 'Prepared in FSSAI home kitchen'];

  const handleAddToCart = () => {
    if (!meal.isAvailable) return;
    const added = addToCart(meal, 'One-Time', quantity);
    if (added) {
      setFeedback({
        type: 'cart',
        message: `Added ${quantity} × ${meal.title} (₹${itemSubtotal}) to your cart.`,
      });
    }
  };

  const handleSubscribe = () => {
    if (!meal.isAvailable || selectedPlan === 'One-Time') return;
    createSubscription(meal.title, meal.chefName, selectedPlan);
    setFeedback({
      type: 'subscription',
      message: `${selectedPlan} subscription added for ${meal.title}. View it in your dashboard.`,
    });
  };

  return (
    <div className="bg-[#FAF9F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-12">
        {/* Breadcrumb + Back Link */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs text-[#78716C]">
            <button
              type="button"
              onClick={() => setCurrentPage('home')}
              className="hover:text-[#D9531E] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#D6D0C6]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setCurrentPage('explore')}
              className="hover:text-[#D9531E] transition-colors cursor-pointer"
            >
              Explore Meals
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#D6D0C6]" aria-hidden="true" />
            <span className="text-[#1C1917] font-semibold">{meal.title}</span>
          </nav>

          <button
            type="button"
            onClick={() => setCurrentPage('explore')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] hover:text-[#1C1917] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to Explore Meals
          </button>
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            role="status"
            className="bg-white border border-[#1F6E43] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3 text-sm font-semibold text-[#1C1917]">
              <CheckCircle2 className="w-5 h-5 text-[#1F6E43] shrink-0" aria-hidden="true" />
              <span>{feedback.message}</span>
            </div>
            {feedback.type === 'cart' ? (
              <Button size="sm" onClick={onOpenCart}>
                Open Cart
              </Button>
            ) : (
              <Button size="sm" variant="secondary" onClick={() => setCurrentPage('customer-dashboard')}>
                View Subscriptions
              </Button>
            )}
          </div>
        )}

        {/* Top PDP Split: Sticky Large Food Image Left + Contiguous Purchase Module Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Large Food Image */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <ImageFrame
              src={meal.image}
              alt={meal.title}
              fallbackTitle={meal.title}
              aspectClass="aspect-[4/3]"
              className="rounded-xl border border-[#E7E3DC]"
              imgClassName={!meal.isAvailable ? 'grayscale-[35%]' : ''}
              priority
            />
          </div>

          {/* Contiguous Purchase Module */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              {/* Veg/Non-Veg + Category + Rating */}
              <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 text-xs">
                <span
                  className={`inline-flex items-center gap-1.5 font-semibold ${
                    isNonVeg ? 'text-[#B91C1C]' : 'text-[#1F6E43]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center ${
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
                <span aria-hidden="true" className="text-[#D6D0C6]">·</span>
                <span className="text-[#57534E] font-medium">
                  {meal.cuisine || meal.category} · {meal.category}
                </span>
                <span aria-hidden="true" className="text-[#D6D0C6]">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#1C1917] tabular-nums">
                  <Star className="w-3.5 h-3.5 text-[#D9531E] fill-[#D9531E]" aria-hidden="true" />
                  {meal.rating.toFixed(1)} ({meal.reviewsCount} reviews)
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight">
                {meal.title}
              </h1>

              <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
                {meal.description}
              </p>
            </div>

            {/* Purchase Card */}
            <div className="bg-white border border-[#E7E3DC] rounded-xl p-6 space-y-6">
              {/* Price + Prep Time + Availability */}
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#E7E3DC]">
                <div className="space-y-0.5 tabular-nums">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-3xl font-bold text-[#1C1917]">₹{meal.price}</span>
                    {meal.originalPrice && meal.originalPrice > meal.price && (
                      <span className="text-sm text-[#78716C] line-through">₹{meal.originalPrice}</span>
                    )}
                    <span className="text-xs text-[#78716C]">per meal</span>
                  </div>
                </div>

                <div className="text-right space-y-1 text-xs">
                  <p
                    className={`font-semibold ${
                      meal.isAvailable ? 'text-[#1F6E43]' : 'text-[#B91C1C]'
                    }`}
                  >
                    {meal.isAvailable ? 'Available today' : 'Currently unavailable'}
                  </p>
                  <p className="text-[#57534E] inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#D9531E]" aria-hidden="true" />
                    Prep: {meal.prepTime || '25 mins'} · Delivery: {meal.deliveryTime}
                  </p>
                </div>
              </div>

              {/* Order Type Selector */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#57534E]">Order frequency</p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'One-Time', label: 'Single Order', note: `₹${meal.price}` },
                      { id: 'Weekly (6 Days)', label: 'Weekly Plan', note: '6 days' },
                      { id: 'Monthly (26 Days)', label: 'Monthly Plan', note: 'Save 18%' },
                    ] as const
                  ).map((plan) => (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setSelectedPlan(plan.id)}
                      className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                        selectedPlan === plan.id
                          ? 'bg-[#FDF3EE] border-[#D9531E] text-[#1C1917]'
                          : 'bg-[#FAF9F7] border-[#E7E3DC] text-[#57534E] hover:border-[#D6D0C6]'
                      }`}
                    >
                      <span className="block text-xs font-semibold text-[#1C1917]">{plan.label}</span>
                      <span className="block text-[11px] text-[#78716C] mt-0.5 tabular-nums">
                        {plan.note}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector + Primary Action */}
              {selectedPlan === 'One-Time' ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-[#57534E]">Quantity</span>
                    <div className="inline-flex items-center border border-[#D6D0C6] rounded-lg bg-[#FAF9F7] overflow-hidden">
                      <button
                        type="button"
                        disabled={!meal.isAvailable || quantity <= 1}
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center text-[#1C1917] hover:bg-[#F3F0EB] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 text-center text-sm font-semibold tabular-nums text-[#1C1917]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        disabled={!meal.isAvailable || quantity >= 20}
                        onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                        aria-label="Increase quantity"
                        className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center text-[#1C1917] hover:bg-[#F3F0EB] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    fullWidth
                    disabled={!meal.isAvailable}
                    onClick={handleAddToCart}
                  >
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    {meal.isAvailable
                      ? `Add to Cart — ₹${itemSubtotal}`
                      : 'Currently Unavailable'}
                  </Button>

                  {!meal.isAvailable && (
                    <p className="text-xs text-[#B91C1C]">
                      This dish is sold out for today’s slot and cannot be added to the cart right now.
                    </p>
                  )}
                </div>
              ) : (
                <Button
                  size="lg"
                  fullWidth
                  disabled={!meal.isAvailable}
                  onClick={handleSubscribe}
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  {meal.isAvailable
                    ? `Subscribe to ${selectedPlan}`
                    : 'Currently Unavailable'}
                </Button>
              )}
            </div>

            {/* Key Kitchen Promises */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs text-[#57534E]">
              <p className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#1F6E43] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Freshly cooked in small batches</span>
              </p>
              <p className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#1F6E43] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Hygienic spill-proof packaging</span>
              </p>
              <p className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#1F6E43] shrink-0 mt-0.5" aria-hidden="true" />
                <span>FSSAI-verified home kitchen</span>
              </p>
            </div>
          </div>
        </div>

        {/* Lower Details: Ingredients + Chef Information + Ratings & Reviews */}
        <div className="pt-10 border-t border-[#E7E3DC] grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left 7 cols: Ingredients + Reviews */}
          <div className="lg:col-span-7 space-y-10">
            {/* Ingredients */}
            <section className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                Ingredients
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white border border-[#E7E3DC] rounded-xl p-6">
                {ingredients.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-[#57534E]">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#D9531E] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Ratings & Reviews */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                    Ratings & Reviews
                  </h2>
                  <p className="text-xs text-[#78716C] mt-0.5">
                    Sample customer reviews · Illustrative data for development
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1917] tabular-nums">
                  <Star className="w-4 h-4 text-[#D9531E] fill-[#D9531E]" aria-hidden="true" />
                  <span>{meal.rating.toFixed(1)}</span>
                  <span className="text-[#78716C] font-normal">({meal.reviewsCount} ratings)</span>
                </div>
              </div>

              <div className="space-y-3">
                {(meal.sampleReviews && meal.sampleReviews.length > 0
                  ? meal.sampleReviews
                  : [
                      {
                        reviewId: 'rev_default',
                        authorName: 'Sample Customer',
                        rating: Math.round(meal.rating),
                        date: 'Recently',
                        comment: 'Fresh homestyle flavor with clean packaging and punctual delivery.',
                        isSample: true,
                      },
                    ]
                ).map((review) => (
                  <article
                    key={review.reviewId}
                    className="bg-white border border-[#E7E3DC] rounded-xl p-5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#1C1917]">
                        {review.authorName}
                        {review.isSample && (
                          <span className="font-normal text-[#78716C]"> · Sample review</span>
                        )}
                      </span>
                      <span className="text-[#78716C] tabular-nums">
                        {review.rating.toFixed(1)} ★ · {review.date}
                      </span>
                    </div>
                    <p className="text-sm text-[#57534E] leading-relaxed">{review.comment}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          {/* Right 5 cols: Chef Information */}
          <aside className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
              Prepared By
            </h2>

            {chef ? (
              <div className="bg-white border border-[#E7E3DC] rounded-xl overflow-hidden">
                <ImageFrame
                  src={chef.image}
                  alt={chef.name}
                  fallbackTitle={chef.name}
                  aspectClass="aspect-[4/3]"
                />
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <div className="flex items-center flex-wrap gap-x-2 text-xs text-[#78716C]">
                      <span className="inline-flex items-center gap-1 font-medium text-[#1F6E43]">
                        <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        FSSAI {chef.fssaiLicense}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-medium text-[#57534E]">
                        {chef.rating.toFixed(1)} ★ ({chef.totalReviews})
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                      {chef.name}
                    </h3>
                    <p className="text-sm font-medium text-[#D9531E]">{chef.kitchenName}</p>
                    {chef.location && (
                      <p className="inline-flex items-center gap-1 text-xs text-[#78716C] pt-0.5">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {chef.location}
                      </p>
                    )}
                  </div>

                  <p className="text-sm text-[#57534E] leading-relaxed">{chef.bio}</p>

                  <p className="text-xs text-[#78716C]">
                    <span className="font-semibold text-[#57534E]">Specialties: </span>
                    {chef.specialties}
                  </p>

                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => onViewChefProfile(chef)}
                  >
                    View Chef Profile
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-[#E7E3DC] rounded-xl p-6 space-y-2">
                <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                  {meal.chefName}
                </h3>
                <p className="text-sm text-[#57534E]">
                  Verified BachelorBite neighborhood home kitchen.
                </p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};
