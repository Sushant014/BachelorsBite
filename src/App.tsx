/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { MarketplaceProvider } from './context/MarketplaceContext';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { AuthModal } from './components/AuthModal';

import { Home, HomeCategorySelection } from './pages/Home';
import { ExploreMeals } from './pages/ExploreMeals';
import { ChefProfiles } from './pages/ChefProfiles';
import { Subscriptions } from './pages/Subscriptions';
import { MealDetails } from './pages/MealDetails';
import { Checkout } from './pages/Checkout';
import { CustomerDashboard, CustomerDashboardTab } from './pages/CustomerDashboard';
import { ChefDashboard } from './pages/ChefDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { StaticPages } from './pages/StaticPages';
import { ChefProfile, Meal } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [customerDashboardTab, setCustomerDashboardTab] = useState<CustomerDashboardTab>('orders');
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [selectedChefId, setSelectedChefId] = useState<string | null>(null);
  const [exploreQuery, setExploreQuery] = useState<string>('');
  const [exploreCategory, setExploreCategory] = useState<string>('All');
  const [exploreCuisine, setExploreCuisine] = useState<string>('All');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);

  const handleSelectMeal = (meal: Meal) => {
    setSelectedMeal(meal);
    setCurrentPage('meal-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchNavigate = (query: string) => {
    setExploreQuery(query);
    setExploreCategory('All');
    setExploreCuisine('All');
    setCurrentPage('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (selection: HomeCategorySelection) => {
    setExploreQuery('');
    setExploreCategory(selection.category || 'All');
    setExploreCuisine(selection.cuisine || 'All');
    setCurrentPage('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewChefProfile = (chef: ChefProfile) => {
    setSelectedChefId(chef.chefId);
    setCurrentPage('chefs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageChange = (page: string) => {
    if (page !== 'explore') {
      setExploreQuery('');
      setExploreCategory('All');
      setExploreCuisine('All');
    }
    if (page !== 'chefs') {
      setSelectedChefId(null);
    }
    if (page === 'customer-dashboard') {
      setCustomerDashboardTab('orders');
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMySubscriptions = () => {
    setCustomerDashboardTab('subscriptions');
    setCurrentPage('customer-dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hideBottomNav = currentPage === 'meal-details';

  return (
    <AuthProvider>
      <MarketplaceProvider>
        <div className="min-h-[100dvh] w-full max-w-[430px] mx-auto bg-[#FAF9F7] shadow-xl border-x border-[#E7E3DC] flex flex-col font-sans text-[#1C1917] relative">
          <Navbar
            currentPage={currentPage}
            setCurrentPage={handlePageChange}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenAuth={() => setIsAuthOpen(true)}
            onSelectMeal={handleSelectMeal}
            onSearchNavigate={handleSearchNavigate}
          />

          <main className="flex-1">
            {currentPage === 'home' && (
              <Home
                setCurrentPage={handlePageChange}
                onSelectMeal={handleSelectMeal}
                onSearchNavigate={handleSearchNavigate}
                onSelectCategory={handleSelectCategory}
                onViewChefProfile={handleViewChefProfile}
              />
            )}
            {currentPage === 'explore' && (
              <ExploreMeals
                onSelectMeal={handleSelectMeal}
                onNavigateHome={() => handlePageChange('home')}
                initialSearchQuery={exploreQuery}
                initialCategory={exploreCategory}
                initialCuisine={exploreCuisine}
              />
            )}
            {currentPage === 'chefs' && (
              <ChefProfiles
                selectedChefId={selectedChefId}
                onSelectChef={handleViewChefProfile}
                onClearSelectedChef={() => setSelectedChefId(null)}
                onSelectMeal={handleSelectMeal}
              />
            )}
            {currentPage === 'subscriptions' && (
              <Subscriptions
                setCurrentPage={handlePageChange}
                onOpenMySubscriptions={handleOpenMySubscriptions}
              />
            )}
            {currentPage === 'meal-details' && (
              <MealDetails
                meal={selectedMeal}
                setCurrentPage={handlePageChange}
                onOpenCart={() => setIsCartOpen(true)}
                onViewChefProfile={handleViewChefProfile}
                onOpenMySubscriptions={handleOpenMySubscriptions}
              />
            )}
            {currentPage === 'checkout' && <Checkout setCurrentPage={handlePageChange} />}
            {currentPage === 'customer-dashboard' && (
              <CustomerDashboard
                initialTab={customerDashboardTab}
                onBrowsePlans={() => handlePageChange('subscriptions')}
              />
            )}
            {currentPage === 'chef-dashboard' && <ChefDashboard />}
            {currentPage === 'admin-dashboard' && <AdminDashboard />}
            {['about', 'contact', 'become-chef', 'faqs', 'privacy', 'terms', 'refund'].includes(
              currentPage
            ) && <StaticPages page={currentPage} setCurrentPage={handlePageChange} />}
          </main>

          {!hideBottomNav && <Footer setCurrentPage={handlePageChange} />}

          {!hideBottomNav && (
            <MobileBottomNav
              currentPage={currentPage}
              setCurrentPage={handlePageChange}
              onOpenCart={() => setIsCartOpen(true)}
            />
          )}

          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            onProceedToCheckout={() => handlePageChange('checkout')}
          />

          <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
        </div>
      </MarketplaceProvider>
    </AuthProvider>
  );
}
