/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Plus, Utensils, Package, DollarSign, Trash2, CheckCircle2 } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { useAuth } from '../context/AuthContext';
import { Meal } from '../types';
import { Button } from '../components/ui';

export const ChefDashboard: React.FC = () => {
  const { userProfile } = useAuth();
  const { meals, addMeal, deleteMeal, orders, updateOrderStatus } = useMarketplace();
  const [activeTab, setActiveTab] = useState<'menu' | 'orders' | 'earnings' | 'add-meal'>('menu');

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(120);
  const [originalPrice, setOriginalPrice] = useState(150);
  const [category, setCategory] = useState<Meal['category']>('Tiffin');
  const [dietaryType, setDietaryType] = useState<Meal['dietaryType']>('Veg');
  const [image, setImage] = useState('/src/assets/images/meal_deluxe_thali_1797278646462.jpg');
  const [deliveryTime] = useState('30-40 mins');
  const [successMsg, setSuccessMsg] = useState('');

  const chefMeals = meals.filter((m) => m.chefId === 'chef_1');
  const chefOrders = orders.filter((o) => o.chefId === 'chef_1');
  const totalEarnings = chefOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  const handleAddMealSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMeal({
      chefId: 'chef_1',
      chefName: userProfile?.displayName || 'Aunty Sharma',
      title,
      description,
      price: Number(price),
      originalPrice: Number(originalPrice),
      category,
      dietaryType,
      image,
      rating: 5.0,
      reviewsCount: 1,
      isAvailable: true,
      deliveryTime,
    });
    setSuccessMsg('Meal added to your kitchen menu!');
    setTitle('');
    setDescription('');
    setTimeout(() => {
      setSuccessMsg('');
      setActiveTab('menu');
    }, 2000);
  };

  return (
    <div className="px-4 py-5 space-y-5">
      {/* Header Banner */}
      <div className="bg-[#1C1917] text-white rounded-2xl p-5 space-y-4">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E87A48]">
            Home Chef Portal
          </p>
          <h1 className="font-display text-2xl font-semibold leading-tight">
            {userProfile?.displayName || 'Aunty Sharma’s Kitchen'}
          </h1>
          <p className="text-xs text-[#A8A29E]">FSSAI Certified · 4.9 ★ (320 reviews)</p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-white/10">
          <div className="bg-white/5 rounded-xl p-3">
            <p className="text-xl font-bold text-[#E87A48] tabular-nums">₹{totalEarnings}</p>
            <p className="text-[11px] text-[#A8A29E]">Total Earnings</p>
          </div>
          <div className="bg-white/5 rounded-xl p-3">
            <p className="text-xl font-bold text-[#E87A48] tabular-nums">{chefOrders.length}</p>
            <p className="text-[11px] text-[#A8A29E]">Orders</p>
          </div>
        </div>
      </div>

      {/* Horizontal Swipeable Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
        {[
          { id: 'menu', label: `Menu (${chefMeals.length})`, Icon: Utensils },
          { id: 'add-meal', label: 'Add Meal', Icon: Plus },
          { id: 'orders', label: `Orders (${chefOrders.length})`, Icon: Package },
          { id: 'earnings', label: 'Earnings', Icon: DollarSign },
        ].map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id as typeof activeTab)}
            className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === id
                ? 'bg-[#D9531E] text-white'
                : 'bg-white border border-[#E7E3DC] text-[#57534E]'
            }`}
          >
            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      {/* Tab: Menu */}
      {activeTab === 'menu' && (
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-semibold text-[#1C1917]">Kitchen Menu</h2>
            <Button size="sm" className="rounded-xl" onClick={() => setActiveTab('add-meal')}>
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Add Meal
            </Button>
          </div>

          <div className="space-y-3">
            {chefMeals.map((meal) => (
              <div
                key={meal.mealId}
                className="bg-white rounded-2xl border border-[#E7E3DC] p-3.5 flex gap-3 items-start"
              >
                <img
                  src={meal.image}
                  alt={meal.title}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 border border-[#E7E3DC]"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[#1C1917] leading-tight truncate">
                      {meal.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => deleteMeal(meal.mealId)}
                      aria-label={`Remove ${meal.title}`}
                      className="w-9 h-9 -mt-1 -mr-1 rounded-lg text-[#78716C] hover:text-[#B91C1C] inline-flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-[#57534E] line-clamp-2">{meal.description}</p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-sm font-bold text-[#1C1917] tabular-nums">
                      ₹{meal.price}
                    </span>
                    <span className="text-[11px] font-semibold text-[#1F6E43]">
                      {meal.isAvailable ? 'Available' : 'Unavailable'} · {meal.dietaryType}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Add Meal */}
      {activeTab === 'add-meal' && (
        <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-4">
          <h2 className="font-display text-lg font-semibold text-[#1C1917]">Add New Dish</h2>
          {successMsg && (
            <div className="bg-[#EBF5EE] border border-[#C6E5CF] text-[#1F6E43] p-3 rounded-xl font-semibold text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              {successMsg}
            </div>
          )}
          <form onSubmit={handleAddMealSubmit} className="space-y-3.5">
            <div>
              <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                Meal Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Shahi Paneer Thali"
                className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm focus:bg-white focus:border-[#D9531E]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                Description & Ingredients
              </label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="4 Phulkas, Shahi Paneer, Jeera Rice, Salad..."
                className="w-full px-3.5 py-2.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm focus:bg-white focus:border-[#D9531E]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                  Price (₹)
                </label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                  Original (₹)
                </label>
                <input
                  type="number"
                  required
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm tabular-nums"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Meal['category'])}
                  className="w-full min-h-[44px] px-3 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-xs font-semibold"
                >
                  <option value="Tiffin">Tiffin</option>
                  <option value="Thali">Thali</option>
                  <option value="Breakfast">Breakfast</option>
                  <option value="Healthy">Healthy</option>
                  <option value="Snacks">Snacks</option>
                  <option value="Desserts">Desserts</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                  Dietary
                </label>
                <select
                  value={dietaryType}
                  onChange={(e) => setDietaryType(e.target.value as Meal['dietaryType'])}
                  className="w-full min-h-[44px] px-3 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-xs font-semibold"
                >
                  <option value="Veg">Veg</option>
                  <option value="Non-Veg">Non-Veg</option>
                  <option value="Jain">Jain</option>
                  <option value="Vegan">Vegan</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                Food Image Path / URL
              </label>
              <input
                type="text"
                required
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-xs"
              />
            </div>
            <Button type="submit" fullWidth className="min-h-[46px] rounded-xl">
              Publish Meal to Menu
            </Button>
          </form>
        </div>
      )}

      {/* Tab: Orders */}
      {activeTab === 'orders' && (
        <div className="space-y-3.5">
          <h2 className="font-display text-lg font-semibold text-[#1C1917]">Incoming Orders</h2>
          {chefOrders.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl border border-[#E7E3DC] text-center text-xs text-[#78716C]">
              No orders received yet.
            </div>
          ) : (
            <div className="space-y-3">
              {chefOrders.map((order) => (
                <div
                  key={order.orderId}
                  className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-[#1C1917]">{order.orderId}</h3>
                      <p className="text-xs text-[#57534E] mt-0.5">
                        {order.customerName} · {order.phone}
                      </p>
                      <p className="text-[11px] text-[#78716C] mt-0.5">{order.deliveryAddress}</p>
                    </div>
                    <span className="text-base font-bold text-[#1C1917] tabular-nums shrink-0">
                      ₹{order.totalAmount}
                    </span>
                  </div>

                  <div className="pt-2.5 border-t border-[#E7E3DC] flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#D9531E]">{order.status}</span>
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.orderId, e.target.value as any)}
                      aria-label={`Update status for ${order.orderId}`}
                      className="min-h-[40px] px-3 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-xs font-semibold text-[#1C1917]"
                    >
                      <option value="Placed">Placed</option>
                      <option value="Preparing">Preparing</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Earnings */}
      {activeTab === 'earnings' && (
        <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-4">
          <h2 className="font-display text-lg font-semibold text-[#1C1917]">Earnings & Payouts</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#FDF3EE] p-4 rounded-xl border border-[#F3D2C1]">
              <p className="text-[11px] font-semibold uppercase text-[#D9531E]">Revenue</p>
              <p className="text-2xl font-bold text-[#1C1917] mt-1 tabular-nums">
                ₹{totalEarnings}
              </p>
            </div>
            <div className="bg-[#EBF5EE] p-4 rounded-xl border border-[#C6E5CF]">
              <p className="text-[11px] font-semibold uppercase text-[#1F6E43]">Next Payout</p>
              <p className="text-2xl font-bold text-[#1C1917] mt-1 tabular-nums">
                ₹{Math.round(totalEarnings * 0.9)}
              </p>
              <p className="text-[10px] text-[#57534E] mt-0.5">After 10% platform fee</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
