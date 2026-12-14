/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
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
  onOpenMySubscriptions?: () => void;
}

export const MealDetails: React.FC<MealDetailsProps> = ({
  meal,
  setCurrentPage,
  onOpenCart,
  onViewChefProfile,
  onOpenMySubscriptions,
}) => {
  const { chefs, addToCart, createSubscription } = useMarketplace();
  const [selectedPlan, setSelectedPlan] = useState<
    'One-Time' | 'Weekly (6 Days)' | 'Monthly (26 Days)'
  >('One-Time');
  const [quantity, setQuantity] = useState<number>(1);
  const [feedback, setFeedback] = useState<{
    type: 'cart' | 'subscription';
    message: string;
  } | null>(null);

  useEffect(() => {
    setQuantity(1);
    setSelectedPlan('One-Time');
    setFeedback(null);
  }, [meal?.mealId]);

  if (!meal) {
    return (
      <div className="px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-semibold text-[#1C1917]">No meal selected</h1>
        <p className="text-xs text-[#57534E] leading-relaxed">
          Choose a dish from Explore Meals to view ingredients, chef details, and pricing.
        </p>
        <div className="pt-1">
          <Button className="min-h-[44px] rounded-xl" onClick={() => setCurrentPage('explore')}>
            Explore Meals
          </Button>
        </div>
      </div>
    );
  }

  const chef = chefs.find((c) => c.chefId === meal.chefId) || null;
  const isNonVeg = meal.dietaryType === 'Non-Veg';
  const itemSubtotal = meal.price * quantity;
  const weeklyPlanPrice = Math.round(meal.price * 6 * 0.9);
  const monthlyPlanPrice = Math.round(meal.price * 26 * 0.82);
  const ingredients =
    meal.ingredients && meal.ingredients.length > 0
      ? meal.ingredients
      : [
          'Fresh seasonal vegetables',
          'Whole spices',
          'Cold-pressed oil',
          'Prepared in FSSAI home kitchen',
        ];

  const handleAddToCart = () => {
    if (!meal.isAvailable) return;
    const added = addToCart(meal, 'One-Time', quantity);
    if (added) {
      setFeedback({
        type: 'cart',
        message: `Added ${quantity} × ${meal.title} (₹${itemSubtotal}) to your cart.`,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubscribe = () => {
    if (!meal.isAvailable || selectedPlan === 'One-Time') return;
    const planPrice = selectedPlan === 'Weekly (6 Days)' ? weeklyPlanPrice : monthlyPlanPrice;
    const created = createSubscription(meal.title, meal.chefName, selectedPlan, {
      price: planPrice,
      mealId: meal.mealId,
      deliveryTime: 'Lunch (12:30 PM)',
    });
    setFeedback({
      type: 'subscription',
      message: `${selectedPlan} activated (${created.subId}) for ₹${planPrice}.`,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FAF9F7] pb-28">
      <div className="px-4 pt-3.5 space-y-5">
        {/* Compact Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center flex-wrap gap-1 text-[11px] text-[#78716C]"
        >
          <button
            type="button"
            onClick={() => setCurrentPage('home')}
            className="hover:text-[#D9531E] cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="w-3 h-3 text-[#D6D0C6]" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setCurrentPage('explore')}
            className="hover:text-[#D9531E] cursor-pointer"
          >
            Explore
          </button>
          <ChevronRight className="w-3 h-3 text-[#D6D0C6]" aria-hidden="true" />
          <span className="text-[#1C1917] font-semibold truncate max-w-[180px]">{meal.title}</span>
        </nav>

        {/* Inline Feedback Banner */}
        {feedback && (
          <div
            role="status"
            className="bg-white border border-[#1F6E43] rounded-2xl p-3.5 flex items-center justify-between gap-3"
          >
            <div className="flex items-start gap-2.5 text-xs font-semibold text-[#1C1917]">
              <CheckCircle2 className="w-4 h-4 text-[#1F6E43] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{feedback.message}</span>
            </div>
            {feedback.type === 'cart' ? (
              <Button size="sm" className="shrink-0 rounded-xl" onClick={onOpenCart}>
                Cart
              </Button>
            ) : (
              <Button
                size="sm"
                variant="secondary"
                className="shrink-0 rounded-xl"
                onClick={() =>
                  onOpenMySubscriptions
                    ? onOpenMySubscriptions()
                    : setCurrentPage('customer-dashboard')
                }
              >
                My Plans
              </Button>
            )}
          </div>
        )}

        {/* Food Hero Photo */}
        <ImageFrame
          src={meal.image}
          alt={meal.title}
          fallbackTitle={meal.title}
          aspectClass="aspect-[4/3]"
          className="rounded-2xl border border-[#E7E3DC]"
          imgClassName={!meal.isAvailable ? 'grayscale-[35%]' : ''}
          priority
        />

        {/* Dish Header + Price + Timing */}
        <div className="space-y-2.5">
          <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs">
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
              {meal.rating.toFixed(1)} ({meal.reviewsCount})
            </span>
          </div>

          <h1 className="font-display text-2xl font-semibold text-[#1C1917] leading-tight">
            {meal.title}
          </h1>

          <p className="text-xs text-[#57534E] leading-relaxed">{meal.description}</p>
        </div>

        {/* Price, Availability & Order Frequency Card */}
        <div className="bg-white border border-[#E7E3DC] rounded-2xl p-4 space-y-4">
          <div className="flex items-baseline justify-between gap-3 pb-3.5 border-b border-[#E7E3DC]">
            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="text-2xl font-bold text-[#1C1917]">₹{meal.price}</span>
              {meal.originalPrice && meal.originalPrice > meal.price && (
                <span className="text-xs text-[#78716C] line-through">₹{meal.originalPrice}</span>
              )}
              <span className="text-[11px] text-[#78716C]">/ meal</span>
            </div>
            <span
              className={`text-xs font-semibold ${
                meal.isAvailable ? 'text-[#1F6E43]' : 'text-[#B91C1C]'
              }`}
            >
              {meal.isAvailable ? 'Available today' : 'Currently unavailable'}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-[#57534E]">
            <Clock className="w-3.5 h-3.5 text-[#D9531E] shrink-0" aria-hidden="true" />
            <span>
              Prep: <strong className="text-[#1C1917]">{meal.prepTime || '25 mins'}</strong> · Delivery:{' '}
              <strong className="text-[#1C1917]">{meal.deliveryTime}</strong>
            </span>
          </div>

          {!meal.isAvailable && (
            <p className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3">
              This dish is sold out for today’s slot and cannot be added to the cart right now.
            </p>
          )}

          {/* Order Frequency Selector */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#57534E]">Order frequency</p>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'One-Time', label: 'Single', note: `₹${meal.price}` },
                  { id: 'Weekly (6 Days)', label: 'Weekly', note: '6 days' },
                  { id: 'Monthly (26 Days)', label: 'Monthly', note: 'Save 18%' },
                ] as const
              ).map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    selectedPlan === plan.id
                      ? 'bg-[#FDF3EE] border-[#D9531E] text-[#1C1917]'
                      : 'bg-[#FAF9F7] border-[#E7E3DC] text-[#57534E]'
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

          {/* Kitchen Guarantees */}
          <div className="pt-2 border-t border-[#E7E3DC] space-y-1.5 text-xs text-[#57534E]">
            <p className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#1F6E43] shrink-0" aria-hidden="true" />
              Freshly cooked in small batches
            </p>
            <p className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#1F6E43] shrink-0" aria-hidden="true" />
              Hygienic spill-proof tiffin packaging
            </p>
            <p className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#1F6E43] shrink-0" aria-hidden="true" />
              FSSAI-verified neighborhood kitchen
            </p>
          </div>
        </div>

        {/* Ingredients */}
        <section className="space-y-2.5">
          <h2 className="font-display text-lg font-semibold text-[#1C1917]">Ingredients</h2>
          <ul className="grid grid-cols-2 gap-2.5 bg-white border border-[#E7E3DC] rounded-2xl p-4">
            {ingredients.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-[#57534E]">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#D9531E] shrink-0 mt-1.5"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Chef Information */}
        <section className="space-y-2.5">
          <h2 className="font-display text-lg font-semibold text-[#1C1917]">Prepared By</h2>
          {chef ? (
            <div className="bg-white border border-[#E7E3DC] rounded-2xl overflow-hidden">
              <ImageFrame
                src={chef.image}
                alt={chef.name}
                fallbackTitle={chef.name}
                aspectClass="aspect-[16/10]"
              />
              <div className="p-4 space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center flex-wrap gap-x-2 text-[11px] text-[#78716C]">
                    <span className="inline-flex items-center gap-1 font-medium text-[#1F6E43]">
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      FSSAI {chef.fssaiLicense}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums font-medium text-[#57534E]">
                      {chef.rating.toFixed(1)} ★ ({chef.totalReviews})
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                    {chef.name}
                  </h3>
                  <p className="text-xs font-medium text-[#D9531E]">{chef.kitchenName}</p>
                  {chef.location && (
                    <p className="inline-flex items-center gap-1 text-[11px] text-[#78716C]">
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      {chef.location}
                    </p>
                  )}
                </div>

                <p className="text-xs text-[#57534E] leading-relaxed">{chef.bio}</p>

                <p className="text-[11px] text-[#78716C]">
                  <span className="font-semibold text-[#57534E]">Specialties: </span>
                  {chef.specialties}
                </p>

                <Button
                  variant="outline"
                  fullWidth
                  className="min-h-[44px] rounded-xl"
                  onClick={() => onViewChefProfile(chef)}
                >
                  View Chef Profile
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-[#E7E3DC] rounded-2xl p-4 space-y-1">
              <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                {meal.chefName}
              </h3>
              <p className="text-xs text-[#57534E]">
                Verified BachelorBite neighborhood home kitchen.
              </p>
            </div>
          )}
        </section>

        {/* Ratings & Reviews */}
        <section className="space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#1C1917]">
                Ratings & Reviews
              </h2>
              <p className="text-[11px] text-[#78716C]">Sample reviews · Development data</p>
            </div>
            <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#1C1917] tabular-nums">
              <Star className="w-3.5 h-3.5 text-[#D9531E] fill-[#D9531E]" aria-hidden="true" />
              <span>{meal.rating.toFixed(1)}</span>
              <span className="text-[#78716C] font-normal">({meal.reviewsCount})</span>
            </div>
          </div>

          <div className="space-y-2.5">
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
                className="bg-white border border-[#E7E3DC] rounded-2xl p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-semibold text-[#1C1917]">
                    {review.authorName}
                    {review.isSample && (
                      <span className="font-normal text-[#78716C]"> · Sample</span>
                    )}
                  </span>
                  <span className="text-[#78716C] tabular-nums">
                    {review.rating.toFixed(1)} ★ · {review.date}
                  </span>
                </div>
                <p className="text-xs text-[#57534E] leading-relaxed">{review.comment}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* Sticky Thumb-Zone Bottom Purchase Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-white/95 backdrop-blur-md border-t border-[#E7E3DC] px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        {selectedPlan === 'One-Time' ? (
          <div className="flex items-center gap-3">
            {/* Compact Quantity Stepper */}
            <div className="inline-flex items-center border border-[#D6D0C6] rounded-xl bg-[#FAF9F7] overflow-hidden shrink-0">
              <button
                type="button"
                disabled={!meal.isAvailable || quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-11 inline-flex items-center justify-center text-[#1C1917] active:bg-[#F3F0EB] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center text-sm font-bold tabular-nums text-[#1C1917]">
                {quantity}
              </span>
              <button
                type="button"
                disabled={!meal.isAvailable || quantity >= 20}
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="w-10 h-11 inline-flex items-center justify-center text-[#1C1917] active:bg-[#F3F0EB] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <Button
              size="md"
              fullWidth
              disabled={!meal.isAvailable}
              className="min-h-[44px] rounded-xl"
              onClick={handleAddToCart}
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              {meal.isAvailable ? `Add to Cart · ₹${itemSubtotal}` : 'Unavailable'}
            </Button>
          </div>
        ) : (
          <Button
            size="md"
            fullWidth
            disabled={!meal.isAvailable}
            className="min-h-[46px] rounded-xl"
            onClick={handleSubscribe}
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            {meal.isAvailable
              ? `Subscribe · ₹${
                  selectedPlan === 'Weekly (6 Days)' ? weeklyPlanPrice : monthlyPlanPrice
                }`
              : 'Currently Unavailable'}
          </Button>
        )}
      </div>
    </div>
  );
};
