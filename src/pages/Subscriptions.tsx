/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Button, SectionHeader } from '../components/ui';

interface SubscriptionsProps {
  setCurrentPage: (page: string) => void;
}

const PLAN_OPTIONS: Array<{
  id: 'Daily (1 Day)' | 'Weekly (6 Days)' | 'Monthly (26 Days)';
  name: string;
  cadence: string;
  price: number;
  unit: string;
  savings: string;
  description: string;
  features: string[];
}> = [
  {
    id: 'Daily (1 Day)',
    name: 'Daily Meal Plan',
    cadence: '1 Day · Flexible Trial',
    price: 120,
    unit: 'per meal',
    savings: 'Pay as you go',
    description: 'Try a local home kitchen for a single lunch or dinner with zero long-term lock-in.',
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
    price: 680,
    unit: 'per week',
    savings: 'Save 10% vs single orders',
    description: 'Ideal for students and professionals looking for consistent weekday meals.',
    features: [
      '6 scheduled homemade meals',
      'Rotating sabzi, dal, and fresh phulkas',
      'Skip or reschedule up to 24 hours ahead',
    ],
  },
  {
    id: 'Monthly (26 Days)',
    name: 'Monthly Meal Plan',
    cadence: '26 Days · Full Routine',
    price: 2890,
    unit: 'per month',
    savings: 'Save 18% vs single orders',
    description: 'Complete monthly tiffin convenience with full pause credits and priority delivery slots.',
    features: [
      '26 curated meals across the month',
      'Pause anytime when traveling home',
      'Priority lunch & dinner dispatch',
    ],
  },
];

export const Subscriptions: React.FC<SubscriptionsProps> = ({ setCurrentPage }) => {
  const { meals, createSubscription } = useMarketplace();
  const [selectedMealId, setSelectedMealId] = useState<string>(meals[0]?.mealId || '');
  const [confirmedPlan, setConfirmedPlan] = useState<string>('');

  const selectedMeal = meals.find((m) => m.mealId === selectedMealId) || meals[0];

  const handleSelectPlan = (planType: 'Daily (1 Day)' | 'Weekly (6 Days)' | 'Monthly (26 Days)') => {
    if (!selectedMeal) return;
    createSubscription(selectedMeal.title, selectedMeal.chefName, planType);
    setConfirmedPlan(`${planType} for ${selectedMeal.title} (${selectedMeal.chefName})`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <SectionHeader
        kicker="Meal Subscriptions"
        title="Daily, Weekly & Monthly Tiffin Plans"
        subtitle="Select your preferred homestyle meal and schedule. Plans can be paused or adjusted from your dashboard."
        actionLabel="Explore individual meals"
        onAction={() => setCurrentPage('explore')}
      />

      {/* Preferred Meal Selector */}
      <div className="bg-white border border-[#E7E3DC] rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#78716C]">Choose your primary tiffin dish</p>
          <p className="text-sm text-[#57534E]">
            Your selected kitchen will prepare this base plan with daily homestyle variations.
          </p>
        </div>

        <select
          value={selectedMealId}
          onChange={(e) => setSelectedMealId(e.target.value)}
          aria-label="Choose base meal for subscription"
          className="min-h-[44px] px-4 py-2.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-lg text-sm font-medium text-[#1C1917] md:w-96 focus:border-[#D9531E]"
        >
          {meals.map((meal) => (
            <option key={meal.mealId} value={meal.mealId}>
              {meal.title} — {meal.chefName} (₹{meal.price})
            </option>
          ))}
        </select>
      </div>

      {confirmedPlan && (
        <div
          role="status"
          className="bg-white border border-[#1F6E43] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#1F6E43] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#1C1917]">
                Subscription added to your dashboard: {confirmedPlan}
              </p>
              <p className="text-xs text-[#57534E] mt-0.5">
                Demo preview record saved locally. Live billing integration is not enabled yet.
              </p>
            </div>
          </div>
          <Button size="sm" variant="secondary" onClick={() => setCurrentPage('customer-dashboard')}>
            View in Dashboard
          </Button>
        </div>
      )}

      {/* Plan Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        {PLAN_OPTIONS.map((plan) => {
          const isMonthly = plan.id === 'Monthly (26 Days)';
          return (
            <div
              key={plan.id}
              className={`rounded-xl p-7 flex flex-col justify-between gap-6 border ${
                isMonthly
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-white text-[#1C1917] border-[#E7E3DC]'
              }`}
            >
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className={`text-xs font-semibold ${isMonthly ? 'text-[#E87A48]' : 'text-[#D9531E]'}`}>
                    {plan.cadence}
                  </p>
                  <h2 className="font-display text-2xl font-semibold">{plan.name}</h2>
                  <p className={`text-xs ${isMonthly ? 'text-[#A8A29E]' : 'text-[#78716C]'}`}>
                    {plan.savings}
                  </p>
                </div>

                <div className="flex items-baseline gap-1.5 tabular-nums">
                  <span className="text-3xl font-bold">₹{plan.price}</span>
                  <span className={`text-xs ${isMonthly ? 'text-[#A8A29E]' : 'text-[#78716C]'}`}>
                    {plan.unit}
                  </span>
                </div>

                <p className={`text-sm leading-relaxed ${isMonthly ? 'text-[#D6D0C6]' : 'text-[#57534E]'}`}>
                  {plan.description}
                </p>

                <ul className="space-y-2.5 pt-3 border-t border-current/10 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${isMonthly ? 'text-[#E87A48]' : 'text-[#1F6E43]'}`}
                        aria-hidden="true"
                      />
                      <span className={isMonthly ? 'text-[#E7E3DC]' : 'text-[#57534E]'}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant={isMonthly ? 'primary' : 'outline'}
                fullWidth
                onClick={() => handleSelectPlan(plan.id)}
              >
                Choose {plan.name}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
