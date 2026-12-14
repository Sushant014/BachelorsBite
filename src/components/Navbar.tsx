/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  User as UserIcon,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useMarketplace } from '../context/MarketplaceContext';
import { Button } from './ui';
import { Meal, UserRole } from '../types';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onSelectMeal: (meal: Meal) => void;
  onSearchNavigate: (query: string) => void;
}

const PAGE_TITLES: Record<string, string> = {
  explore: 'Explore Meals',
  chefs: 'Home Chefs',
  subscriptions: 'Meal Plans',
  'meal-details': 'Meal Details',
  checkout: 'Checkout',
  'customer-dashboard': 'My Account',
  'chef-dashboard': 'Chef Studio',
  'admin-dashboard': 'Admin Control',
  about: 'About BachelorBite',
  contact: 'Customer Support',
  'become-chef': 'Become a Chef',
  faqs: 'FAQs',
  privacy: 'Privacy Policy',
  terms: 'Terms & Conditions',
  refund: 'Refund Policy',
};

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  onOpenAuth,
  onSelectMeal,
  onSearchNavigate,
}) => {
  const { userProfile, signOut, signInDemo } = useAuth();
  const { meals } = useMarketplace();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const isHome = currentPage === 'home';

  const searchMatches = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    if (!q) return meals.slice(0, 5);
    return meals
      .filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.chefName.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q) ||
          (m.cuisine && m.cuisine.toLowerCase().includes(q))
      )
      .slice(0, 6);
  }, [meals, searchInput]);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  const navigateTo = (page: string) => {
    setCurrentPage(page);
    setMenuOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDashboard = (role: UserRole) => {
    if (role === 'customer') navigateTo('customer-dashboard');
    else if (role === 'chef') navigateTo('chef-dashboard');
    else navigateTo('admin-dashboard');
  };

  const handleRoleSwitch = (role: UserRole) => {
    signInDemo(role);
    openDashboard(role);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchInput.trim();
    setSearchOpen(false);
    onSearchNavigate(q);
  };

  const handleBack = () => {
    if (currentPage === 'meal-details') {
      navigateTo('explore');
    } else {
      navigateTo('home');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-[#FAF9F7]/95 backdrop-blur-md border-b border-[#E7E3DC]">
        <div className="px-4 h-14 flex items-center justify-between gap-2">
          {/* Left Slot: Brand Logo & Tagline on Home, Back Arrow + Title on inner pages */}
          {isHome ? (
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="flex items-center gap-2.5 text-left min-w-0 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-lg bg-[#D9531E] text-white flex items-center justify-center shrink-0"
              >
                <UtensilsCrossed className="w-4 h-4" />
              </span>
              <span className="flex flex-col leading-tight min-w-0">
                <span className="font-display text-lg font-semibold tracking-tight text-[#1C1917] truncate">
                  BachelorBite
                </span>
                <span className="text-[10px] font-medium text-[#78716C] truncate">
                  Ghar Jaisa Khana, Har Din.
                </span>
              </span>
            </button>
          ) : (
            <div className="flex items-center gap-1 min-w-0">
              <button
                type="button"
                onClick={handleBack}
                aria-label="Go back"
                className="min-h-[44px] min-w-[44px] -ml-2 inline-flex items-center justify-center rounded-xl text-[#1C1917] hover:bg-[#F3F0EB] transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <span className="font-display text-base font-semibold text-[#1C1917] truncate">
                {PAGE_TITLES[currentPage] || 'BachelorBite'}
              </span>
            </div>
          )}

          {/* Right Slot: Search + Account/Menu (44x44px hitboxes) */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search meals"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-[#1C1917] hover:bg-[#F3F0EB] transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu and account"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-[#1C1917] hover:bg-[#F3F0EB] transition-colors cursor-pointer"
            >
              {userProfile ? (
                <span className="w-8 h-8 rounded-full bg-[#1C1917] text-white text-xs font-bold flex items-center justify-center">
                  {userProfile.displayName[0]}
                </span>
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Search Bottom Sheet */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#1C1917]/50 backdrop-blur-xs flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Search homemade meals"
        >
          <div className="w-full max-w-[430px] bg-white rounded-t-3xl shadow-2xl max-h-[82dvh] flex flex-col">
            <div className="w-10 h-1.5 bg-[#D6D0C6] rounded-full mx-auto mt-3 mb-2" />
            <div className="px-4 pb-3 border-b border-[#E7E3DC] flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-[#1C1917]">Search Meals</h2>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-[#57534E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-4 overflow-y-auto">
              <form onSubmit={handleSearchSubmit} className="flex gap-2">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Thali, rajma, idli, chef name..."
                    className="w-full min-h-[44px] pl-10 pr-3 py-2.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm text-[#1C1917] focus:bg-white focus:border-[#D9531E]"
                  />
                </div>
                <Button type="submit" size="md">
                  Go
                </Button>
              </form>

              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#78716C] px-1 mb-2">
                  {searchInput.trim() ? 'Matching dishes' : 'Popular dishes'}
                </p>
                {searchMatches.length > 0 ? (
                  <ul className="divide-y divide-[#F3F0EB]">
                    {searchMatches.map((meal) => (
                      <li key={meal.mealId}>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            setSearchInput('');
                            onSelectMeal(meal);
                          }}
                          className="w-full min-h-[56px] px-2 py-2.5 text-left flex items-center justify-between gap-3 active:bg-[#FAF9F7] rounded-xl cursor-pointer"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#1C1917] truncate">
                              {meal.title}
                            </p>
                            <p className="text-xs text-[#78716C] truncate">
                              {meal.chefName} · {meal.category}
                            </p>
                          </div>
                          <span className="text-sm font-bold text-[#1C1917] tabular-nums shrink-0">
                            ₹{meal.price}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-[#78716C] py-6 text-center">
                    No dishes found for “{searchInput}”.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Account & Menu Bottom Sheet */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#1C1917]/50 backdrop-blur-xs flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="App navigation and account"
        >
          <div className="w-full max-w-[430px] bg-white rounded-t-3xl shadow-2xl max-h-[86dvh] flex flex-col">
            <div className="w-10 h-1.5 bg-[#D6D0C6] rounded-full mx-auto mt-3 mb-2" />
            <div className="px-5 pb-3 border-b border-[#E7E3DC] flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#1C1917]">
                  Menu & Account
                </h2>
                <p className="text-xs text-[#78716C]">Ghar Jaisa Khana, Har Din.</p>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-[#57534E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-5 overflow-y-auto pb-8">
              {/* Account Card */}
              {userProfile ? (
                <div className="bg-[#FAF9F7] border border-[#E7E3DC] rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#1C1917] truncate">
                        {userProfile.displayName}
                      </p>
                      <p className="text-xs text-[#78716C] truncate">
                        {userProfile.email} · {userProfile.role}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        signOut();
                        setMenuOpen(false);
                      }}
                      aria-label="Sign out"
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-[#B84315] hover:bg-[#FDF3EE] cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>

                  <Button
                    size="md"
                    fullWidth
                    onClick={() => openDashboard(userProfile.role)}
                  >
                    <LayoutDashboard className="w-4 h-4" aria-hidden="true" />
                    Open {userProfile.role} dashboard
                  </Button>
                </div>
              ) : (
                <Button
                  size="lg"
                  fullWidth
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenAuth();
                  }}
                >
                  <UserIcon className="w-4 h-4" aria-hidden="true" />
                  Login / Register
                </Button>
              )}

              {/* Quick Role Switch */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#78716C]">Switch workspace role</p>
                <div className="grid grid-cols-3 gap-2">
                  {(['customer', 'chef', 'admin'] as UserRole[]).map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => handleRoleSwitch(role)}
                      className={`min-h-[44px] rounded-xl text-xs font-semibold capitalize border transition-colors cursor-pointer ${
                        userProfile?.role === role
                          ? 'bg-[#D9531E] text-white border-[#D9531E]'
                          : 'bg-[#FAF9F7] text-[#1C1917] border-[#E7E3DC]'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation Links */}
              <div className="space-y-1 border-t border-[#E7E3DC] pt-4">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'explore', label: 'Explore Meals' },
                  { id: 'chefs', label: 'Home Chefs' },
                  { id: 'subscriptions', label: 'Subscriptions' },
                  { id: 'become-chef', label: 'Become a Chef' },
                  { id: 'about', label: 'About BachelorBite' },
                  { id: 'contact', label: 'Contact & Support' },
                  { id: 'faqs', label: 'FAQs' },
                ].map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => navigateTo(link.id)}
                    className={`w-full min-h-[48px] px-3 rounded-xl text-left text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                      currentPage === link.id
                        ? 'bg-[#FDF3EE] text-[#D9531E] font-semibold'
                        : 'text-[#1C1917] hover:bg-[#FAF9F7]'
                    }`}
                  >
                    <span>{link.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
