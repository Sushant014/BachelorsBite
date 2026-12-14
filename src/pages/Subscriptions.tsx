/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, Check, CheckCircle2, Clock, Pause, Play, X } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { useAuth } from '../context/AuthContext';
import { Subscription } from '../types';
import { Button, SectionHeader } from '../components/ui';

interface SubscriptionsProps {
  setCurrentPage: (page: string) => void;
  onOpenMySubscriptions?: () => void;
}

type PlanId = 'Daily (1 Day)' | 'Weekly (6 Days)' | 'Monthly (26 Days)';

interface PlanTemplate {
  id: PlanId;
  name: string;
  cadence: string;
  days: number;
  discountRate: number;
  unit: string;
  savings: string;
  description: string;
  features: string[];
}

const PLAN_OPTIONS: PlanTemplate[] = [
  {
    id: 'Daily (1 Day)',
    name: 'Daily Meal Plan',
    cadence: '1 Day · Flexible Trial',
    days: 1,
    discountRate: 0,
    unit: 'for 1 day',
    savings: 'Pay as you go',
    description: 'Try a local home kitchen for a single lunch or dinner with zero lock-in.',
    features: [
      'Freshly packed homestyle thali or tiffin',
      'Choice of lunch (12:30 PM) or dinner (7:30 PM)',
      'Switch chefs or dishes every day',
    ],
  },
  {
    id: 'Weekly (6 Days)',
    name: 'Weekly Meal Plan',
    cadence: '6 Days · Mon to Sat',
    days: 6,
    discountRate: 0.1,
    unit: 'for 6 days',
    savings: 'Save 10% vs single orders',
    description: 'Ideal for students and professionals wanting dependable weekday meals.',
    features: [
      '6 scheduled homemade meals',
      'Rotating sabzi, dal, and fresh phulkas',
      'Pause or resume anytime from your dashboard',
    ],
  },
  {
    id: 'Monthly (26 Days)',
    name: 'Monthly Meal Plan',
    cadence: '26 Days · Full Routine',
    days: 26,
    discountRate: 0.18,
    unit: 'for 26 days',
    savings: 'Save 18% vs single orders',
    description: 'Complete monthly tiffin routine with pause credits and priority slots.',
    features: [
      '26 curated meals across the month',
      'Pause anytime when traveling home',
      'Priority lunch & dinner dispatch',
    ],
  },
];

const DELIVERY_SLOTS = ['Lunch (12:30 PM)', 'Dinner (07:30 PM)'] as const;

function getTomorrowIso(): string {
  const date = new Date(Date.now() + 24 * 60 * 60 * 1000);
  return date.toISOString().split('T')[0];
}

function calculatePlanPrice(baseMealPrice: number, plan: PlanTemplate): number {
  const raw = baseMealPrice * plan.days * (1 - plan.discountRate);
  return Math.round(raw);
}

export const Subscriptions: React.FC<SubscriptionsProps> = ({
  setCurrentPage,
  onOpenMySubscriptions,
}) => {
  const { meals, subscriptions, createSubscription, updateSubscriptionStatus } = useMarketplace();
  const { firebaseUser, userProfile } = useAuth();

  const availableMeals = useMemo(() => {
    const avail = meals.filter((m) => m.isAvailable);
    return avail.length > 0 ? avail : meals;
  }, [meals]);

  const [selectedMealId, setSelectedMealId] = useState<string>(availableMeals[0]?.mealId || '');
  const [deliverySlot, setDeliverySlot] = useState<string>(DELIVERY_SLOTS[0]);
  const [startDate, setStartDate] = useState<string>(getTomorrowIso);

  const [pendingPlan, setPendingPlan] = useState<PlanTemplate | null>(null);
  const [createdSub, setCreatedSub] = useState<Subscription | null>(null);

  useEffect(() => {
    if (!selectedMealId && availableMeals.length > 0) {
      setSelectedMealId(availableMeals[0].mealId);
    }
  }, [availableMeals, selectedMealId]);

  const selectedMeal =
    availableMeals.find((m) => m.mealId === selectedMealId) || availableMeals[0] || null;

  const activeUid = firebaseUser?.uid || userProfile?.uid || 'demo_customer_123';
  const myActiveSubs = useMemo(
    () => subscriptions.filter((s) => s.customerId === activeUid && s.status !== 'Cancelled'),
    [subscriptions, activeUid]
  );

  const handleOpenPlanSheet = (plan: PlanTemplate) => {
    setCreatedSub(null);
    setPendingPlan(plan);
  };

  const handleConfirmSubscription = () => {
    if (!pendingPlan || !selectedMeal) return;
    const planPrice = calculatePlanPrice(selectedMeal.price, pendingPlan);
    const created = createSubscription(selectedMeal.title, selectedMeal.chefName, pendingPlan.id, {
      deliveryTime: deliverySlot,
      startDate,
      price: planPrice,
      mealId: selectedMeal.mealId,
    });
    setCreatedSub(created);
  };

  const handleGoToPlans = () => {
    setPendingPlan(null);
    setCreatedSub(null);
    if (onOpenMySubscriptions) {
      onOpenMySubscriptions();
    } else {
      setCurrentPage('customer-dashboard');
    }
  };

  return (
    <div className="px-4 py-5 space-y-5">
      <SectionHeader
        kicker="Meal Subscriptions"
        title="Daily, Weekly & Monthly Plans"
        subtitle="Pick your base homestyle dish, delivery slot, and start date."
        actionLabel="Explore"
        onAction={() => setCurrentPage('explore')}
      />

      {/* Quick Summary of User's Active / Paused Subscriptions */}
      {myActiveSubs.length > 0 && (
        <div className="bg-white border border-[#E7E3DC] rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#1C1917]">
                Your Subscriptions ({myActiveSubs.length})
              </p>
              <p className="text-[11px] text-[#78716C]">Manage active or paused tiffin plans</p>
            </div>
            <button
              type="button"
              onClick={handleGoToPlans}
              className="text-xs font-semibold text-[#D9531E] hover:underline cursor-pointer"
            >
              Manage all
            </button>
          </div>

          <div className="space-y-2">
            {myActiveSubs.slice(0, 2).map((sub) => (
              <div
                key={sub.subId}
                className="bg-[#FAF9F7] border border-[#E7E3DC] rounded-xl p-3 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#1C1917] truncate">{sub.mealTitle}</p>
                  <p className="text-[11px] text-[#78716C] truncate">
                    {sub.planType} · {sub.deliveryTime}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateSubscriptionStatus(
                      sub.subId,
                      sub.status === 'Active' ? 'Paused' : 'Active'
                    )
                  }
                  className={`min-h-[34px] px-2.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer ${
                    sub.status === 'Active'
                      ? 'bg-[#EBF5EE] text-[#1F6E43]'
                      : 'bg-[#FDF3EE] text-[#D9531E]'
                  }`}
                >
                  {sub.status === 'Active' ? (
                    <>
                      <Pause className="w-3 h-3" aria-hidden="true" />
                      Active
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3" aria-hidden="true" />
                      Paused
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Subscription Configuration Card */}
      <div className="bg-white border border-[#E7E3DC] rounded-2xl p-4 space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="sub-base-meal" className="block text-xs font-semibold text-[#1C1917]">
            1. Choose your primary tiffin dish
          </label>
          <select
            id="sub-base-meal"
            value={selectedMeal?.mealId || ''}
            onChange={(e) => setSelectedMealId(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-xs font-semibold text-[#1C1917] focus:border-[#D9531E]"
          >
            {availableMeals.map((meal) => (
              <option key={meal.mealId} value={meal.mealId}>
                {meal.title} — {meal.chefName} (₹{meal.price}/meal)
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#1C1917]">2. Preferred delivery slot</p>
          <div className="grid grid-cols-2 gap-2">
            {DELIVERY_SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setDeliverySlot(slot)}
                className={`min-h-[42px] px-3 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  deliverySlot === slot
                    ? 'bg-[#FDF3EE] border-[#D9531E] text-[#D9531E]'
                    : 'bg-[#FAF9F7] border-[#E7E3DC] text-[#57534E]'
                }`}
              >
                <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {slot}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="sub-start-date" className="block text-xs font-semibold text-[#1C1917]">
            3. Start date
          </label>
          <div className="relative">
            <Calendar
              className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="sub-start-date"
              type="date"
              min={new Date().toISOString().split('T')[0]}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full min-h-[44px] pl-10 pr-3.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-xs font-semibold text-[#1C1917] focus:bg-white focus:border-[#D9531E]"
            />
          </div>
        </div>
      </div>

      {/* Stacked Mobile Plan Cards with Dynamic Pricing */}
      <div className="space-y-4">
        {PLAN_OPTIONS.map((plan) => {
          const isMonthly = plan.id === 'Monthly (26 Days)';
          const dynamicPrice = selectedMeal ? calculatePlanPrice(selectedMeal.price, plan) : 120;

          return (
            <div
              key={plan.id}
              className={`rounded-2xl p-5 flex flex-col gap-4 border ${
                isMonthly
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-white text-[#1C1917] border-[#E7E3DC]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <p
                    className={`text-[11px] font-semibold ${
                      isMonthly ? 'text-[#E87A48]' : 'text-[#D9531E]'
                    }`}
                  >
                    {plan.cadence}
                  </p>
                  <h2 className="font-display text-xl font-semibold leading-tight">{plan.name}</h2>
                  <p className={`text-[11px] ${isMonthly ? 'text-[#A8A29E]' : 'text-[#78716C]'}`}>
                    {plan.savings}
                  </p>
                </div>

                <div className="text-right tabular-nums shrink-0">
                  <span className="text-2xl font-bold block leading-none">₹{dynamicPrice}</span>
                  <span
                    className={`text-[11px] ${isMonthly ? 'text-[#A8A29E]' : 'text-[#78716C]'}`}
                  >
                    {plan.unit}
                  </span>
                </div>
              </div>

              <p
                className={`text-xs leading-relaxed ${
                  isMonthly ? 'text-[#D6D0C6]' : 'text-[#57534E]'
                }`}
              >
                {plan.description}
              </p>

              <ul className="space-y-1.5 pt-2.5 border-t border-current/10 text-xs">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check
                      className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                        isMonthly ? 'text-[#E87A48]' : 'text-[#1F6E43]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className={isMonthly ? 'text-[#E7E3DC]' : 'text-[#57534E]'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                variant={isMonthly ? 'primary' : 'outline'}
                fullWidth
                disabled={!selectedMeal}
                className="min-h-[46px] rounded-xl"
                onClick={() => handleOpenPlanSheet(plan)}
              >
                Choose {plan.name} · ₹{dynamicPrice}
              </Button>
            </div>
          );
        })}
      </div>

      {/* Mobile Subscription Confirmation Bottom Sheet */}
      {pendingPlan && selectedMeal && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm meal subscription"
        >
          <div
            className="fixed inset-0 bg-[#1C1917]/50 backdrop-blur-[2px]"
            onClick={() => {
              setPendingPlan(null);
              setCreatedSub(null);
            }}
          />

          <div className="relative w-full max-w-[430px] bg-white rounded-t-3xl shadow-2xl overflow-hidden pb-[env(safe-area-inset-bottom)]">
            <div className="pt-2.5 pb-1 flex justify-center">
              <span className="w-10 h-1 rounded-full bg-[#D6D0C6]" aria-hidden="true" />
            </div>

            {createdSub ? (
              <div className="px-5 py-5 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EBF5EE] text-[#1F6E43] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-display text-lg font-semibold text-[#1C1917]">
                        Subscription Activated!
                      </h2>
                      <p className="text-[11px] text-[#78716C] tabular-nums">
                        ID: {createdSub.subId}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPendingPlan(null);
                      setCreatedSub(null);
                    }}
                    aria-label="Close confirmation"
                    className="w-10 h-10 rounded-xl text-[#57534E] hover:bg-[#F3F0EB] inline-flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="bg-[#FAF9F7] border border-[#E7E3DC] rounded-2xl p-4 space-y-1.5 text-xs">
                  <p className="font-semibold text-[#1C1917]">{createdSub.mealTitle}</p>
                  <p className="text-[#57534E]">Chef: {createdSub.chefName}</p>
                  <p className="text-[#57534E]">
                    Plan: <strong className="text-[#1C1917]">{createdSub.planType}</strong>
                  </p>
                  <p className="text-[#57534E]">
                    Schedule: {createdSub.startDate} to {createdSub.endDate} ·{' '}
                    {createdSub.deliveryTime}
                  </p>
                  {typeof createdSub.price === 'number' && (
                    <p className="text-[#D9531E] font-bold pt-1 tabular-nums">
                      Plan Total: ₹{createdSub.price}
                    </p>
                  )}
                </div>

                <p className="text-[11px] text-[#78716C] leading-relaxed">
                  {firebaseUser
                    ? 'Saved to your account in Cloud Firestore. Live online billing is not enabled yet.'
                    : 'Saved on this device. Sign in with Google to sync subscriptions across devices. Live online billing is not enabled yet.'}
                </p>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <Button
                    variant="outline"
                    fullWidth
                    className="min-h-[44px] rounded-xl"
                    onClick={() => {
                      setPendingPlan(null);
                      setCreatedSub(null);
                    }}
                  >
                    Done
                  </Button>
                  <Button
                    fullWidth
                    className="min-h-[44px] rounded-xl"
                    onClick={handleGoToPlans}
                  >
                    View My Plans
                  </Button>
                </div>
              </div>
            ) : (
              <div className="px-5 py-4 space-y-4">
                <div className="flex items-center justify-between border-b border-[#E7E3DC] pb-3">
                  <div>
                    <p className="text-[11px] font-semibold text-[#D9531E]">{pendingPlan.cadence}</p>
                    <h2 className="font-display text-lg font-semibold text-[#1C1917]">
                      Confirm {pendingPlan.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPendingPlan(null)}
                    aria-label="Close sheet"
                    className="w-10 h-10 rounded-xl text-[#57534E] hover:bg-[#F3F0EB] inline-flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="bg-[#FAF9F7] border border-[#E7E3DC] rounded-2xl p-4 space-y-2 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#78716C]">Dish</span>
                    <span className="font-semibold text-[#1C1917] text-right">
                      {selectedMeal.title}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#78716C]">Home Chef</span>
                    <span className="font-medium text-[#1C1917]">{selectedMeal.chefName}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#78716C]">Delivery Slot</span>
                    <span className="font-medium text-[#1C1917]">{deliverySlot}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#78716C]">Start Date</span>
                    <span className="font-medium text-[#1C1917] tabular-nums">{startDate}</span>
                  </div>
                  <div className="flex justify-between gap-2 pt-2 border-t border-[#E7E3DC] text-sm font-bold tabular-nums">
                    <span className="text-[#1C1917]">Total ({pendingPlan.days} meals)</span>
                    <span className="text-[#D9531E]">
                      ₹{calculatePlanPrice(selectedMeal.price, pendingPlan)}
                    </span>
                  </div>
                </div>

                <Button
                  fullWidth
                  className="min-h-[48px] rounded-xl"
                  onClick={handleConfirmSubscription}
                >
                  Activate Subscription · ₹{calculatePlanPrice(selectedMeal.price, pendingPlan)}
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
