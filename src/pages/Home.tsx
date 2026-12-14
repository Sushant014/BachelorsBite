/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Search } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { ChefProfile, Meal } from '../types';
import { Button, ChefHighlightCard, ImageFrame, MealCard, SectionHeader } from '../components/ui';

export interface HomeCategorySelection {
  label: string;
  category?: string;
  cuisine?: string;
}

interface HomeProps {
  setCurrentPage: (page: string) => void;
  onSelectMeal: (meal: Meal) => void;
  onSearchNavigate: (query: string) => void;
  onSelectCategory: (selection: HomeCategorySelection) => void;
  onViewChefProfile: (chef: ChefProfile) => void;
}

const HERO_IMAGE = '/src/assets/images/hero_tiffin_spread_1797278646803.jpg';
const CHEF_SECTION_IMAGE = '/src/assets/images/chef_aunty_sharma_1797278650669.jpg';

const PROOF_METRICS = [
  { label: 'FSSAI Verified Kitchens', detail: 'Hygiene-checked local home cooks' },
  { label: 'Lunch & Dinner Slots', detail: 'Hot delivery at 12:30 PM & 7:30 PM' },
  { label: '4.9 / 5 Meal Rating', detail: 'Consistent homestyle taste & portions' },
  { label: 'Flexible Tiffin Plans', detail: 'Pause or skip deliveries anytime' },
];

const CATEGORIES: Array<{
  title: string;
  subtitle: string;
  filter: HomeCategorySelection;
}> = [
  {
    title: 'Daily Thali',
    subtitle: 'Complete rotis, dal, sabzi, rice & salad',
    filter: { label: 'Daily Thali', category: 'Thali' },
  },
  {
    title: 'North Indian',
    subtitle: 'Rajma chawal, stuffed parathas & gravies',
    filter: { label: 'North Indian', cuisine: 'North Indian' },
  },
  {
    title: 'South Indian',
    subtitle: 'Soft idlis, medu vada, sambar & chutneys',
    filter: { label: 'South Indian', cuisine: 'South Indian' },
  },
  {
    title: 'Healthy Meals',
    subtitle: 'Light dal khichdi & low-oil bowls',
    filter: { label: 'Healthy Meals', category: 'Healthy' },
  },
  {
    title: 'Breakfast',
    subtitle: 'Kanda poha, parathas & morning combos',
    filter: { label: 'Breakfast', category: 'Breakfast' },
  },
  {
    title: 'Snacks',
    subtitle: 'Crisp vadas, evening bites & filter coffee',
    filter: { label: 'Snacks', category: 'Snacks' },
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Discover meals',
    description: 'Browse daily thalis, tiffins, breakfast bowls, and snacks cooked near your neighborhood.',
  },
  {
    step: '02',
    title: 'Choose your home chef',
    description: 'Review kitchen profiles, specialties, FSSAI details, and ratings before picking your cook.',
  },
  {
    step: '03',
    title: 'Order your food',
    description: 'Place a single meal order or pick a daily, weekly, or monthly tiffin slot that fits your routine.',
  },
  {
    step: '04',
    title: 'Enjoy homemade meals',
    description: 'Receive warm, freshly packed homestyle food delivered on schedule to your hostel or apartment.',
  },
];

const SUBSCRIPTION_PLANS = [
  {
    name: 'Daily Meal Plans',
    cadence: '1 Day · Flexible Trial',
    price: '₹120',
    unit: 'per meal',
    description: 'Ideal for trying a new home chef or ordering lunch and dinner whenever your schedule gets busy.',
    perks: [
      'No multi-day commitment',
      'Choose lunch or dinner slot',
      'Switch kitchens any day',
    ],
    highlighted: false,
  },
  {
    name: 'Weekly Meal Plans',
    cadence: '6 Days · Save 10%',
    price: '₹680',
    unit: 'per week',
    description: 'Built for students and working professionals who want reliable weekday lunches without cooking.',
    perks: [
      '6 scheduled homemade meals',
      'Rotating daily homestyle menu',
      'Reschedule with 24h notice',
    ],
    highlighted: false,
  },
  {
    name: 'Monthly Meal Plans',
    cadence: '26 Days · Save 18%',
    price: '₹2,890',
    unit: 'per month',
    description: 'Our most economical subscription for full-month ghar jaisa khana with complete pause flexibility.',
    perks: [
      '26 curated meals with priority slots',
      'Pause or skip dates anytime',
      'Dedicated customer support',
    ],
    highlighted: true,
  },
];

const SAMPLE_TESTIMONIALS = [
  {
    quote:
      'After two semesters of heavy hostel mess food, switching to a weekday homestyle thali made a huge difference. The phulkas arrive soft and warm right before afternoon lectures.',
    name: 'Arjun Deshmukh',
    role: 'M.Tech Student, Powai',
    plan: 'Monthly Thali Plan',
  },
  {
    quote:
      'Working late product sprints meant I relied on restaurant delivery every night. Having a verified home chef deliver fresh South Indian tiffins saved money and felt much lighter.',
    name: 'Neha Kulkarni',
    role: 'Software Engineer, Bengaluru',
    plan: 'Weekly Tiffin Plan',
  },
  {
    quote:
      'Being able to pause my tiffin when traveling home on weekends makes BachelorBite easy to stick with. The dal khichdi tastes genuinely home-cooked.',
    name: 'Rohan Joshi',
    role: 'CA Intern, Pune',
    plan: 'Monthly Healthy Plan',
  },
];

export const Home: React.FC<HomeProps> = ({
  setCurrentPage,
  onSelectMeal,
  onSearchNavigate,
  onSelectCategory,
  onViewChefProfile,
}) => {
  const { meals, chefs, addToCart } = useMarketplace();
  const [searchQuery, setSearchQuery] = useState('');

  const popularMeals = useMemo(() => {
    const flagshipIds = ['meal_1', 'meal_2', 'meal_4'];
    const picked = flagshipIds
      .map((id) => meals.find((m) => m.mealId === id))
      .filter((m): m is Meal => Boolean(m));
    return picked.length === 3 ? picked : meals.slice(0, 3);
  }, [meals]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchNavigate(searchQuery.trim());
  };

  return (
    <div className="bg-[#FAF9F7]">
      {/* 1. HERO SECTION */}
      <section className="border-b border-[#E7E3DC] bg-[#FAF9F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm font-semibold text-[#D9531E] tracking-wide">
                Fresh Homestyle Tiffin Marketplace
              </p>

              <h1 className="font-display text-[clamp(2.35rem,4.5vw,3.75rem)] font-semibold text-[#1C1917] leading-[1.06] tracking-tight max-w-xl">
                Ghar Jaisa Khana, Har Din.
              </h1>

              <p className="text-[15px] sm:text-base text-[#57534E] leading-relaxed max-w-lg">
                Wholesome, low-oil homemade meals prepared fresh every day by verified local home chefs—delivered hot to students, bachelors, and busy professionals.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button size="lg" onClick={() => setCurrentPage('explore')}>
                  Explore Meals
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button variant="outline" size="lg" onClick={() => setCurrentPage('become-chef')}>
                  Become a Chef
                </Button>
              </div>

              {/* Quick Inline Search */}
              <form
                onSubmit={handleHeroSearch}
                className="flex flex-col sm:flex-row gap-2 max-w-lg pt-2"
              >
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search thali, rajma chawal, idli, or chef..."
                    aria-label="Search homemade meals or home chefs"
                    className="w-full min-h-[44px] pl-10 pr-4 py-2.5 bg-white border border-[#D6D0C6] rounded-lg text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#D9531E] transition-colors"
                  />
                </div>
                <Button type="submit" variant="secondary" size="md">
                  Search
                </Button>
              </form>
            </div>

            <div className="lg:col-span-6">
              <ImageFrame
                src={HERO_IMAGE}
                alt="Freshly packed stainless steel Indian tiffin box beside warm handmade phulkas, dal tadka, paneer sabzi, and rice"
                fallbackTitle="BachelorBite Homestyle Tiffin Spread"
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[440px]"
                className="rounded-xl border border-[#E7E3DC]"
                priority
              />
            </div>
          </div>

          {/* Full-width 4-Column Trust Strip */}
          <div className="mt-12 pt-8 border-t border-[#E7E3DC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROOF_METRICS.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="text-sm font-semibold text-[#1C1917] tabular-nums">{item.label}</p>
                <p className="text-xs text-[#78716C] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. POPULAR MEALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8">
        <SectionHeader
          kicker="Most Ordered Today"
          title="Popular Meals"
          subtitle="Freshly cooked homestyle favorites prepared in small batches by neighborhood home chefs."
          actionLabel="Explore all meals"
          onAction={() => setCurrentPage('explore')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {popularMeals.map((meal) => (
            <MealCard
              key={meal.mealId}
              meal={meal}
              onSelect={onSelectMeal}
              onAddToCart={(selected) => addToCart(selected, 'One-Time')}
            />
          ))}
        </div>
      </section>

      {/* 3. EXPLORE BY CATEGORY */}
      <section className="border-y border-[#E7E3DC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
          <SectionHeader
            kicker="Browse Menus"
            title="Explore by Category"
            subtitle="Choose a category to filter daily homemade meals tailored to your craving."
            actionLabel="View full menu"
            onAction={() => setCurrentPage('explore')}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORIES.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => onSelectCategory(item.filter)}
                className="group text-left bg-[#FAF9F7] hover:bg-[#FDF3EE] border border-[#E7E3DC] hover:border-[#D9531E] rounded-xl p-5 flex items-center justify-between gap-4 transition-colors duration-150 cursor-pointer"
              >
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#78716C] tabular-nums">
                    0{idx + 1}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#1C1917] group-hover:text-[#D9531E] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-[#78716C] group-hover:text-[#D9531E] group-hover:translate-x-0.5 transition-all shrink-0"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED HOME CHEFS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8">
        <SectionHeader
          kicker="Verified Local Cooks"
          title="Featured Home Chefs"
          subtitle="Meet the home chefs bringing authentic regional recipes and clean home kitchens to your table."
          actionLabel="View all chefs"
          onAction={() => setCurrentPage('chefs')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {chefs.slice(0, 3).map((chef) => (
            <ChefHighlightCard
              key={chef.chefId}
              chef={chef}
              onViewProfile={onViewChefProfile}
            />
          ))}
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="border-y border-[#E7E3DC] bg-[#F3F0EB]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
          <SectionHeader
            kicker="Simple Daily Routine"
            title="How It Works"
            subtitle="From choosing a home chef to warm doorstep delivery in four straightforward steps."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div key={item.step} className="space-y-3 pt-4 border-t border-[#D6D0C6]">
                <p className="text-xs font-semibold text-[#D9531E] tabular-nums">{item.step}.</p>
                <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SUBSCRIPTION SECTION */}
      <section id="subscriptions" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
        <SectionHeader
          kicker="Tiffin Subscriptions"
          title="Meal Plans Built for Everyday Living"
          subtitle="Save time and money with dependable daily, weekly, or monthly homestyle tiffin schedules."
          actionLabel="View Plans"
          onAction={() => setCurrentPage('subscriptions')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6 border ${
                plan.highlighted
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-white text-[#1C1917] border-[#E7E3DC]'
              }`}
            >
              <div className="space-y-4">
                <div className="space-y-1">
                  <p
                    className={`text-xs font-semibold ${
                      plan.highlighted ? 'text-[#E87A48]' : 'text-[#D9531E]'
                    }`}
                  >
                    {plan.cadence}
                  </p>
                  <h3 className="font-display text-2xl font-semibold">
                    {plan.name}
                  </h3>
                </div>

                <div className="flex items-baseline gap-1.5 tabular-nums">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  <span
                    className={`text-xs ${
                      plan.highlighted ? 'text-[#A8A29E]' : 'text-[#78716C]'
                    }`}
                  >
                    {plan.unit}
                  </span>
                </div>

                <p
                  className={`text-sm leading-relaxed ${
                    plan.highlighted ? 'text-[#D6D0C6]' : 'text-[#57534E]'
                  }`}
                >
                  {plan.description}
                </p>

                <ul className="space-y-2.5 pt-2 border-t border-current/10 text-sm">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          plan.highlighted ? 'text-[#E87A48]' : 'text-[#1F6E43]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className={plan.highlighted ? 'text-[#E7E3DC]' : 'text-[#57534E]'}>
                        {perk}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant={plan.highlighted ? 'primary' : 'outline'}
                fullWidth
                onClick={() => setCurrentPage('subscriptions')}
              >
                View Plans
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* 7. BECOME A CHEF SECTION */}
      <section className="border-y border-[#E7E3DC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5">
              <ImageFrame
                src={CHEF_SECTION_IMAGE}
                alt="Verified Indian home chef smiling in her sunlit kitchen holding a stainless steel tiffin"
                fallbackTitle="Partner Home Kitchen"
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                className="rounded-xl border border-[#E7E3DC]"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="text-sm font-semibold text-[#D9531E]">
                Partner With BachelorBite
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight">
                Cook from your own kitchen, earn with pride.
              </h2>
              <p className="text-[15px] text-[#57534E] leading-relaxed max-w-xl">
                Turn your everyday culinary skill into dependable monthly income. We help home cooks with FSSAI onboarding, daily order management, and punctual delivery logistics—so you focus purely on fresh cooking.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2 border-t border-[#E7E3DC]">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#1C1917]">Set your daily cap</p>
                  <p className="text-xs text-[#78716C]">Accept only the number of tiffins comfortable for your kitchen.</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#1C1917]">Simple verification</p>
                  <p className="text-xs text-[#78716C]">Guided kitchen hygiene check and FSSAI registration support.</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#1C1917]">Weekly payouts</p>
                  <p className="text-xs text-[#78716C]">Transparent earnings dashboard with direct bank transfers.</p>
                </div>
              </div>

              <div className="pt-2">
                <Button size="lg" onClick={() => setCurrentPage('become-chef')}>
                  Register as a Home Chef
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CUSTOMER TESTIMONIALS (CLEARLY LABELLED SAMPLE CONTENT) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
        <SectionHeader
          kicker="Sample Customer Testimonials · Illustrative Content"
          title="What Our Community Says"
          subtitle="Representative sample feedback illustrating how students and professionals use BachelorBite every week."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="bg-white border border-[#E7E3DC] rounded-xl p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#78716C]">
                  Sample review · {item.plan}
                </p>
                <blockquote className="text-sm text-[#1C1917] leading-relaxed">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="pt-4 border-t border-[#E7E3DC] text-xs">
                <p className="font-semibold text-[#1C1917]">{item.name}</p>
                <p className="text-[#78716C] mt-0.5">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
};
