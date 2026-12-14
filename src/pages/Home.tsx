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
  { label: 'FSSAI Verified', detail: 'Hygiene-checked local home kitchens' },
  { label: 'Daily Slots', detail: 'Hot lunch 12:30 PM & dinner 7:30 PM' },
  { label: '4.9 / 5 Rated', detail: 'Consistent homestyle portions' },
  { label: 'Pause Anytime', detail: 'Skip tiffin dates with 1 tap' },
];

const CATEGORIES: Array<{
  title: string;
  subtitle: string;
  filter: HomeCategorySelection;
}> = [
  {
    title: 'Daily Thali',
    subtitle: 'Rotis, dal, sabzi & rice',
    filter: { label: 'Daily Thali', category: 'Thali' },
  },
  {
    title: 'North Indian',
    subtitle: 'Rajma, parathas & gravies',
    filter: { label: 'North Indian', cuisine: 'North Indian' },
  },
  {
    title: 'South Indian',
    subtitle: 'Idlis, vada & sambar',
    filter: { label: 'South Indian', cuisine: 'South Indian' },
  },
  {
    title: 'Healthy Meals',
    subtitle: 'Dal khichdi & light bowls',
    filter: { label: 'Healthy Meals', category: 'Healthy' },
  },
  {
    title: 'Breakfast',
    subtitle: 'Poha, parathas & combos',
    filter: { label: 'Breakfast', category: 'Breakfast' },
  },
  {
    title: 'Snacks',
    subtitle: 'Vadas & evening bites',
    filter: { label: 'Snacks', category: 'Snacks' },
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Discover meals',
    description: 'Browse daily thalis, tiffins, breakfast bowls, and snacks cooked nearby.',
  },
  {
    step: '02',
    title: 'Choose your chef',
    description: 'Check chef profiles, FSSAI badges, specialties, and ratings.',
  },
  {
    step: '03',
    title: 'Order your food',
    description: 'Book a single meal or a flexible daily, weekly, or monthly tiffin.',
  },
  {
    step: '04',
    title: 'Enjoy homemade',
    description: 'Get warm, freshly packed food delivered to your hostel or flat.',
  },
];

const SUBSCRIPTION_PLANS = [
  {
    name: 'Daily Meal Plans',
    cadence: '1 Day · Flexible Trial',
    price: '₹120',
    unit: 'per meal',
    description: 'Try a new home chef or order lunch and dinner whenever your day gets busy.',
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
    description: 'Built for students and working professionals wanting dependable weekday meals.',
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
    description: 'Our best-value plan for everyday ghar jaisa khana with full pause flexibility.',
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
      'Switching to a weekday homestyle thali made a huge difference. The phulkas arrive soft and warm right before afternoon lectures.',
    name: 'Arjun Deshmukh',
    role: 'M.Tech Student, Powai',
    plan: 'Monthly Thali Plan',
  },
  {
    quote:
      'Working late sprints meant restaurant delivery every night. Having a verified home chef deliver fresh South Indian tiffins saved money and felt much lighter.',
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
      {/* 1. MOBILE HERO SECTION */}
      <section className="px-4 pt-4 pb-7 border-b border-[#E7E3DC] bg-[#FAF9F7] space-y-5">
        {/* Search Input right below App Bar for instant thumb access */}
        <form onSubmit={handleHeroSearch} className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search thali, rajma, idli, or chef..."
              aria-label="Search homemade meals or home chefs"
              className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 bg-white border border-[#D6D0C6] rounded-xl text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#D9531E] transition-colors"
            />
          </div>
          <Button type="submit" variant="secondary" size="md" className="min-h-[44px] px-4 rounded-xl">
            Go
          </Button>
        </form>

        {/* Editorial Hero Photo */}
        <ImageFrame
          src={HERO_IMAGE}
          alt="Freshly packed stainless steel Indian tiffin box beside warm handmade phulkas, dal tadka, paneer sabzi, and rice"
          fallbackTitle="BachelorBite Homestyle Tiffin Spread"
          aspectClass="aspect-[16/10]"
          className="rounded-2xl border border-[#E7E3DC]"
          priority
        />

        {/* Headline & Copy */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D9531E]">
            Fresh Homestyle Tiffin Marketplace
          </p>
          <h1 className="font-display text-[1.95rem] font-semibold text-[#1C1917] leading-[1.1] tracking-tight">
            Ghar Jaisa Khana, Har Din.
          </h1>
          <p className="text-[13.5px] text-[#57534E] leading-relaxed">
            Wholesome, low-oil homemade meals cooked fresh daily by verified local home chefs—delivered hot to students and busy professionals.
          </p>
        </div>

        {/* Thumb-Friendly Dual CTAs */}
        <div className="grid grid-cols-2 gap-2.5">
          <Button
            size="md"
            fullWidth
            className="min-h-[46px] rounded-xl"
            onClick={() => setCurrentPage('explore')}
          >
            Explore Meals
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="md"
            fullWidth
            className="min-h-[46px] rounded-xl"
            onClick={() => setCurrentPage('become-chef')}
          >
            Become a Chef
          </Button>
        </div>

        {/* 2x2 Trust Strip */}
        <div className="pt-4 border-t border-[#E7E3DC] grid grid-cols-2 gap-x-4 gap-y-3">
          {PROOF_METRICS.map((item) => (
            <div key={item.label} className="space-y-0.5">
              <p className="text-xs font-semibold text-[#1C1917] tabular-nums">{item.label}</p>
              <p className="text-[11px] text-[#78716C] leading-snug">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. EXPLORE BY CATEGORY (2-COLUMN MOBILE GRID) */}
      <section className="px-4 py-8 bg-white border-b border-[#E7E3DC] space-y-5">
        <SectionHeader
          kicker="Browse Menus"
          title="Explore by Category"
          subtitle="Tap a category to filter daily homemade meals."
          actionLabel="Full menu"
          onAction={() => setCurrentPage('explore')}
        />

        <div className="grid grid-cols-2 gap-2.5">
          {CATEGORIES.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              onClick={() => onSelectCategory(item.filter)}
              className="group text-left bg-[#FAF9F7] active:bg-[#FDF3EE] border border-[#E7E3DC] hover:border-[#D9531E] rounded-2xl p-3.5 flex flex-col justify-between gap-2 min-h-[92px] transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[11px] font-semibold text-[#D9531E] tabular-nums">
                  0{idx + 1}
                </span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-[#78716C] group-hover:text-[#D9531E]"
                  aria-hidden="true"
                />
              </div>
              <div className="space-y-0.5">
                <h3 className="font-display text-[15px] font-semibold text-[#1C1917] leading-tight">
                  {item.title}
                </h3>
                <p className="text-[11px] text-[#57534E] leading-snug line-clamp-2">
                  {item.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. POPULAR MEALS */}
      <section className="px-4 py-8 space-y-5">
        <SectionHeader
          kicker="Most Ordered Today"
          title="Popular Meals"
          subtitle="Freshly cooked in small batches by neighborhood home chefs."
          actionLabel="View all"
          onAction={() => setCurrentPage('explore')}
        />

        <div className="space-y-4">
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

      {/* 4. FEATURED HOME CHEFS (HORIZONTAL SWIPE CAROUSEL) */}
      <section className="py-8 bg-white border-y border-[#E7E3DC] space-y-5">
        <div className="px-4">
          <SectionHeader
            kicker="Verified Local Cooks"
            title="Featured Home Chefs"
            subtitle="Swipe to meet verified neighborhood home kitchens."
            actionLabel="All chefs"
            onAction={() => setCurrentPage('chefs')}
          />
        </div>

        <div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar px-4 pb-1">
          {chefs.slice(0, 3).map((chef) => (
            <div key={chef.chefId} className="w-[84%] shrink-0 snap-start">
              <ChefHighlightCard chef={chef} onViewProfile={onViewChefProfile} />
            </div>
          ))}
        </div>
      </section>

      {/* 5. HOW IT WORKS (2x2 MOBILE GRID) */}
      <section className="px-4 py-8 bg-[#F3F0EB]/60 border-b border-[#E7E3DC] space-y-5">
        <SectionHeader
          kicker="Simple Routine"
          title="How It Works"
          subtitle="Warm homemade tiffins in four quick steps."
        />

        <div className="grid grid-cols-2 gap-4">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div key={item.step} className="space-y-1.5 pt-3 border-t border-[#D6D0C6]">
              <p className="text-xs font-semibold text-[#D9531E] tabular-nums">{item.step}.</p>
              <h3 className="font-display text-base font-semibold text-[#1C1917] leading-tight">
                {item.title}
              </h3>
              <p className="text-xs text-[#57534E] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. SUBSCRIPTION SECTION */}
      <section id="subscriptions" className="px-4 py-8 space-y-5">
        <SectionHeader
          kicker="Tiffin Subscriptions"
          title="Meal Plans for Everyday Living"
          subtitle="Save time and money with dependable daily, weekly, or monthly schedules."
          actionLabel="View Plans"
          onAction={() => setCurrentPage('subscriptions')}
        />

        <div className="space-y-3.5">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-5 flex flex-col gap-4 border ${
                plan.highlighted
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-white text-[#1C1917] border-[#E7E3DC]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <p
                    className={`text-[11px] font-semibold ${
                      plan.highlighted ? 'text-[#E87A48]' : 'text-[#D9531E]'
                    }`}
                  >
                    {plan.cadence}
                  </p>
                  <h3 className="font-display text-xl font-semibold leading-tight">
                    {plan.name}
                  </h3>
                </div>
                <div className="text-right tabular-nums shrink-0">
                  <span className="text-2xl font-bold block leading-none">{plan.price}</span>
                  <span
                    className={`text-[11px] ${
                      plan.highlighted ? 'text-[#A8A29E]' : 'text-[#78716C]'
                    }`}
                  >
                    {plan.unit}
                  </span>
                </div>
              </div>

              <p
                className={`text-xs leading-relaxed ${
                  plan.highlighted ? 'text-[#D6D0C6]' : 'text-[#57534E]'
                }`}
              >
                {plan.description}
              </p>

              <ul className="space-y-1.5 pt-2.5 border-t border-current/10 text-xs">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2">
                    <Check
                      className={`w-3.5 h-3.5 shrink-0 ${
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

              <Button
                variant={plan.highlighted ? 'primary' : 'outline'}
                fullWidth
                className="min-h-[44px] rounded-xl"
                onClick={() => setCurrentPage('subscriptions')}
              >
                View Plans
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* 7. BECOME A CHEF SECTION */}
      <section className="px-4 py-8 bg-white border-y border-[#E7E3DC] space-y-5">
        <ImageFrame
          src={CHEF_SECTION_IMAGE}
          alt="Verified Indian home chef smiling in her sunlit kitchen holding a stainless steel tiffin"
          fallbackTitle="Partner Home Kitchen"
          aspectClass="aspect-[16/10]"
          className="rounded-2xl border border-[#E7E3DC]"
        />

        <div className="space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D9531E]">
            Partner With BachelorBite
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#1C1917] leading-tight tracking-tight">
            Cook from your own kitchen, earn with pride.
          </h2>
          <p className="text-xs text-[#57534E] leading-relaxed">
            Turn everyday cooking into dependable monthly income. We support FSSAI onboarding, daily order management, and punctual delivery logistics.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 pt-3 border-t border-[#E7E3DC]">
          <div className="flex items-start gap-2.5">
            <Check className="w-4 h-4 text-[#1F6E43] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-[#1C1917]">Set your daily cap</p>
              <p className="text-[11px] text-[#78716C]">Accept only the tiffin volume comfortable for your kitchen.</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Check className="w-4 h-4 text-[#1F6E43] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-[#1C1917]">Guided verification & weekly payouts</p>
              <p className="text-[11px] text-[#78716C]">Hygiene onboarding support with transparent earnings tracking.</p>
            </div>
          </div>
        </div>

        <Button
          size="md"
          fullWidth
          className="min-h-[46px] rounded-xl"
          onClick={() => setCurrentPage('become-chef')}
        >
          Register as a Home Chef
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>
      </section>

      {/* 8. CUSTOMER TESTIMONIALS (HORIZONTAL SWIPE · SAMPLE CONTENT) */}
      <section className="py-8 space-y-5">
        <div className="px-4">
          <SectionHeader
            kicker="Sample Customer Testimonials"
            title="What Our Community Says"
            subtitle="Illustrative sample feedback from students and professionals."
          />
        </div>

        <div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar px-4 pb-1">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="w-[84%] shrink-0 snap-start bg-white border border-[#E7E3DC] rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <p className="text-[11px] font-medium text-[#78716C]">
                  Sample review · {item.plan}
                </p>
                <blockquote className="text-xs text-[#1C1917] leading-relaxed">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="pt-3 border-t border-[#E7E3DC] text-xs">
                <p className="font-semibold text-[#1C1917]">{item.name}</p>
                <p className="text-[11px] text-[#78716C] mt-0.5">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
};
