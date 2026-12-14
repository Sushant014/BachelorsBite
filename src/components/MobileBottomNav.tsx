/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Calendar, ChefHat, Home, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';

interface MobileBottomNavProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  onOpenCart: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentPage,
  setCurrentPage,
  onOpenCart,
}) => {
  const { cartCount } = useMarketplace();

  const tabs = [
    { id: 'home', label: 'Home', Icon: Home },
    { id: 'explore', label: 'Explore', Icon: UtensilsCrossed },
    { id: 'chefs', label: 'Chefs', Icon: ChefHat },
    { id: 'subscriptions', label: 'Plans', Icon: Calendar },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-white/95 backdrop-blur-md border-t border-[#E7E3DC] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-16 items-center">
        {tabs.map(({ id, label, Icon }) => {
          const isActive =
            currentPage === id || (id === 'explore' && currentPage === 'meal-details');
          return (
            <button
              key={id}
              type="button"
              onClick={() => setCurrentPage(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                isActive ? 'text-[#D9531E]' : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              <Icon
                className="w-[21px] h-[21px]"
                strokeWidth={isActive ? 2.25 : 1.85}
                aria-hidden="true"
              />
              <span className="text-[10px] font-semibold tracking-tight leading-none">
                {label}
              </span>
            </button>
          );
        })}

        {/* Cart Tab */}
        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Open cart, ${cartCount} items`}
          className="min-h-[48px] flex flex-col items-center justify-center gap-1 text-[#78716C] hover:text-[#1C1917] transition-colors relative cursor-pointer"
        >
          <span className="relative inline-flex">
            <ShoppingBag className="w-[21px] h-[21px]" strokeWidth={1.85} aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#D9531E] text-white text-[10px] font-bold flex items-center justify-center tabular-nums leading-none">
                {cartCount}
              </span>
            )}
          </span>
          <span className="text-[10px] font-semibold tracking-tight leading-none">
            Cart
          </span>
        </button>
      </div>
    </nav>
  );
};
