/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ShoppingBag,
  Search,
  Menu,
  X,
  ChevronDown,
  LogOut,
  LayoutDashboard,
  UtensilsCrossed,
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

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'explore', label: 'Explore Meals' },
  { id: 'chefs', label: 'Home Chefs' },
  { id: 'subscriptions', label: 'Subscriptions' },
  { id: 'about', label: 'About' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  onOpenCart,
  onOpenAuth,
  onSelectMeal,
  onSearchNavigate,
}) => {
  const { userProfile, signOut, signInDemo } = useAuth();
  const { cart, meals } = useMarketplace();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  const accountRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const searchMatches = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    if (!q) return meals.slice(0, 4);
    return meals
      .filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.chefName.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q) ||
          (m.cuisine && m.cuisine.toLowerCase().includes(q)) ||
          m.description.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [meals, searchInput]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setAccountMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAccountMenuOpen(false);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const navigateTo = (page: string) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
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
    const query = searchInput.trim();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    onSearchNavigate(query);
  };

  const handlePickMeal = (meal: Meal) => {
    setSearchOpen(false);
    setSearchInput('');
    onSelectMeal(meal);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F7]/95 backdrop-blur-md border-b border-[#E7E3DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand Logo & Tagline */}
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className="flex items-center gap-2.5 text-left group shrink-0 cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="w-9 h-9 rounded-lg bg-[#D9531E] text-white flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-[1.03]"
          >
            <UtensilsCrossed className="w-4 h-4" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#1C1917] group-hover:text-[#D9531E] transition-colors whitespace-nowrap">
              BachelorBite
            </span>
            <span className="text-[11px] font-medium text-[#78716C] whitespace-nowrap">
              Ghar Jaisa Khana, Har Din.
            </span>
          </span>
        </button>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive ? 'text-[#1C1917]' : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#D9531E] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search, Cart, Login / Register */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Live Search Popover */}
          <div className="relative" ref={searchRef}>
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search meals"
              aria-expanded={searchOpen}
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-[#1C1917] hover:bg-[#F3F0EB] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            {searchOpen && (
              <div className="absolute right-0 mt-2 w-[min(92vw,360px)] bg-white border border-[#E7E3DC] rounded-xl shadow-xl p-3 z-50">
                <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search
                      className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      ref={searchInputRef}
                      type="search"
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      placeholder="Search thali, rajma, chef..."
                      aria-label="Search homemade meals"
                      className="w-full min-h-[40px] pl-9 pr-3 py-2 bg-[#FAF9F7] border border-[#D6D0C6] rounded-lg text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#D9531E]"
                    />
                  </div>
                  <Button type="submit" size="sm">
                    Search
                  </Button>
                </form>

                <div className="mt-3 pt-2 border-t border-[#E7E3DC]">
                  <p className="text-[11px] font-semibold text-[#78716C] px-2 mb-1.5">
                    {searchInput.trim() ? 'Matching meals' : 'Popular right now'}
                  </p>
                  {searchMatches.length > 0 ? (
                    <ul className="divide-y divide-[#F3F0EB]">
                      {searchMatches.map((meal) => (
                        <li key={meal.mealId}>
                          <button
                            type="button"
                            onClick={() => handlePickMeal(meal)}
                            className="w-full px-2 py-2.5 text-left hover:bg-[#FAF9F7] rounded-lg flex items-center justify-between gap-3 transition-colors cursor-pointer"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-[#1C1917] truncate">
                                {meal.title}
                              </p>
                              <p className="text-xs text-[#78716C] truncate">
                                {meal.chefName} · {meal.category}
                              </p>
                            </div>
                            <span className="text-xs font-semibold text-[#1C1917] tabular-nums shrink-0">
                              ₹{meal.price}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-[#78716C] px-2 py-4 text-center">
                      No meals found for “{searchInput}”.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Cart Icon */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Shopping cart, ${totalCartCount} items`}
            className="min-h-[40px] px-2.5 sm:px-3 py-2 rounded-lg text-sm font-medium text-[#1C1917] hover:bg-[#F3F0EB] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#1C1917]" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span className="tabular-nums text-xs font-semibold text-[#D9531E]">
              ({totalCartCount})
            </span>
          </button>

          {/* Login / Register or User Menu */}
          {userProfile ? (
            <div className="relative" ref={accountRef}>
              <button
                type="button"
                onClick={() => setAccountMenuOpen((prev) => !prev)}
                aria-expanded={accountMenuOpen}
                className="min-h-[40px] px-3.5 py-2 rounded-lg bg-[#1C1917] text-white hover:bg-[#292524] transition-colors inline-flex items-center gap-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="max-w-[100px] truncate">
                  {userProfile.displayName.split(' ')[0]}
                </span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              </button>

              {accountMenuOpen && (
                <div className="absolute right-0 mt-2 w-60 bg-white border border-[#E7E3DC] rounded-xl shadow-lg py-2 z-50">
                  <div className="px-4 py-2.5 border-b border-[#E7E3DC]">
                    <p className="text-sm font-semibold text-[#1C1917] truncate">
                      {userProfile.displayName}
                    </p>
                    <p className="text-xs text-[#78716C] truncate mt-0.5">
                      {userProfile.email} · {userProfile.role}
                    </p>
                  </div>

                  <div className="py-1">
                    <button
                      type="button"
                      onClick={() => openDashboard(userProfile.role)}
                      className="w-full text-left px-4 py-2.5 text-sm font-medium text-[#1C1917] hover:bg-[#FAF9F7] flex items-center gap-2.5 cursor-pointer"
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#D9531E]" aria-hidden="true" />
                      Open {userProfile.role} dashboard
                    </button>
                  </div>

                  <div className="px-4 py-2 border-t border-[#E7E3DC]">
                    <p className="text-xs font-medium text-[#78716C] mb-1.5">Switch workspace role</p>
                    <div className="grid grid-cols-3 gap-1">
                      {(['customer', 'chef', 'admin'] as UserRole[]).map((role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => handleRoleSwitch(role)}
                          className={`py-1.5 px-2 rounded-md text-xs font-medium capitalize transition-colors cursor-pointer ${
                            userProfile.role === role
                              ? 'bg-[#D9531E] text-white'
                              : 'bg-[#F3F0EB] text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-1 border-t border-[#E7E3DC]">
                    <button
                      type="button"
                      onClick={() => {
                        signOut();
                        setAccountMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm font-medium text-[#B84315] hover:bg-[#FDF3EE] flex items-center gap-2.5 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" aria-hidden="true" />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Button size="sm" onClick={onOpenAuth}>
              Login / Register
            </Button>
          )}

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-[#1C1917] hover:bg-[#F3F0EB] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#E7E3DC] px-4 py-4 space-y-3 shadow-lg">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search homemade meals..."
                aria-label="Search homemade meals"
                className="w-full min-h-[44px] pl-9 pr-3 py-2 bg-[#FAF9F7] border border-[#D6D0C6] rounded-lg text-sm text-[#1C1917]"
              />
            </div>
            <Button type="submit" size="sm">
              Go
            </Button>
          </form>

          <nav aria-label="Mobile navigation" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`w-full min-h-[44px] text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#FDF3EE] text-[#D9531E] font-semibold'
                      : 'text-[#1C1917] hover:bg-[#FAF9F7]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => navigateTo('become-chef')}
              className={`w-full min-h-[44px] text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentPage === 'become-chef'
                  ? 'bg-[#FDF3EE] text-[#D9531E] font-semibold'
                  : 'text-[#1C1917] hover:bg-[#FAF9F7]'
              }`}
            >
              Become a Chef
            </button>
            <button
              type="button"
              onClick={() => navigateTo('contact')}
              className={`w-full min-h-[44px] text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentPage === 'contact'
                  ? 'bg-[#FDF3EE] text-[#D9531E] font-semibold'
                  : 'text-[#1C1917] hover:bg-[#FAF9F7]'
              }`}
            >
              Contact Us
            </button>
          </nav>

          <div className="pt-3 border-t border-[#E7E3DC]">
            <p className="px-2 text-xs font-medium text-[#78716C] mb-2">Quick role preview</p>
            <div className="grid grid-cols-3 gap-2">
              {(['customer', 'chef', 'admin'] as UserRole[]).map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => handleRoleSwitch(role)}
                  className="min-h-[40px] rounded-lg border border-[#E7E3DC] bg-[#FAF9F7] text-xs font-semibold capitalize text-[#1C1917] hover:border-[#D9531E] hover:text-[#D9531E] transition-colors cursor-pointer"
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
