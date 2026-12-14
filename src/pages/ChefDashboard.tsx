/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChefHat, Plus, Utensils, Package, DollarSign, Trash2, Edit3, CheckCircle2 } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { useAuth } from '../context/AuthContext';
import { Meal } from '../types';

export const ChefDashboard: React.FC = () => {
  const { userProfile } = useAuth();
  const { meals, addMeal, deleteMeal, orders, updateOrderStatus } = useMarketplace();
  const [activeTab, setActiveTab] = useState<'menu' | 'orders' | 'earnings' | 'add-meal'>('menu');

  // Add meal form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(120);
  const [originalPrice, setOriginalPrice] = useState(150);
  const [category, setCategory] = useState<Meal['category']>('Tiffin');
  const [dietaryType, setDietaryType] = useState<Meal['dietaryType']>('Veg');
  const [image, setImage] = useState('/src/assets/images/meal_deluxe_thali_1797278646462.jpg');
  const [deliveryTime, setDeliveryTime] = useState('30-40 mins');
  const [successMsg, setSuccessMsg] = useState('');

  const chefMeals = meals.filter((m) => m.chefId === 'chef_1'); // Demo chef ID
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
      deliveryTime
    });
    setSuccessMsg('Meal added successfully to your kitchen menu!');
    setTitle('');
    setDescription('');
    setTimeout(() => {
      setSuccessMsg('');
      setActiveTab('menu');
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-stone-900 to-stone-800 text-white rounded-3xl p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">Home Chef Portal</span>
          <h1 className="text-3xl font-black">{userProfile?.displayName || 'Aunty Sharma’s Kitchen'}</h1>
          <p className="text-stone-400 text-sm">FSSAI Certified • Rating: 4.9/5 (320 Reviews)</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 flex gap-6 text-center">
          <div>
            <p className="text-2xl font-black text-orange-400">₹{totalEarnings}</p>
            <p className="text-xs text-stone-300 font-semibold">Total Earnings</p>
          </div>
          <div className="border-l border-white/20 pl-6">
            <p className="text-2xl font-black text-orange-400">{chefOrders.length}</p>
            <p className="text-xs text-stone-300 font-semibold">Total Orders</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-stone-200 pb-4 overflow-x-auto">
        <button
          onClick={() => setActiveTab('menu')}
          className={`px-6 py-3 rounded-2xl text-sm font-extrabold transition flex items-center gap-2 shrink-0 ${
            activeTab === 'menu' ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-stone-700 hover:bg-stone-100'
          }`}
        >
          <Utensils className="w-4 h-4" /> Menu Management ({chefMeals.length})
        </button>
        <button
          onClick={() => setActiveTab('add-meal')}
          className={`px-6 py-3 rounded-2xl text-sm font-extrabold transition flex items-center gap-2 shrink-0 ${
            activeTab === 'add-meal' ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-stone-700 hover:bg-stone-100'
          }`}
        >
          <Plus className="w-4 h-4" /> Add New Meal
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-6 py-3 rounded-2xl text-sm font-extrabold transition flex items-center gap-2 shrink-0 ${
            activeTab === 'orders' ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-stone-700 hover:bg-stone-100'
          }`}
        >
          <Package className="w-4 h-4" /> Customer Orders ({chefOrders.length})
        </button>
        <button
          onClick={() => setActiveTab('earnings')}
          className={`px-6 py-3 rounded-2xl text-sm font-extrabold transition flex items-center gap-2 shrink-0 ${
            activeTab === 'earnings' ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-stone-700 hover:bg-stone-100'
          }`}
        >
          <DollarSign className="w-4 h-4" /> Earnings & Payouts
        </button>
      </div>

      {/* Tab: Menu Management */}
      {activeTab === 'menu' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-stone-900">Your Active Kitchen Menu</h2>
            <button
              onClick={() => setActiveTab('add-meal')}
              className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 shadow-md transition"
            >
              <Plus className="w-4 h-4" /> Add Meal
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {chefMeals.map((meal) => (
              <div key={meal.mealId} className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm flex flex-col">
                <div className="aspect-video relative overflow-hidden">
                  <img src={meal.image} alt={meal.title} className="w-full h-full object-cover" />
                  <span className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full text-xs font-bold">
                    {meal.dietaryType}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-extrabold text-lg text-stone-900">{meal.title}</h3>
                    <p className="text-xs text-stone-500 mt-1 line-clamp-2">{meal.description}</p>
                    <p className="text-xl font-black text-stone-900 mt-3">₹{meal.price}</p>
                  </div>
                  <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">Available</span>
                    <button
                      onClick={() => deleteMeal(meal.mealId)}
                      className="p-2 text-stone-400 hover:text-red-600 transition"
                      title="Remove Meal"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Add Meal */}
      {activeTab === 'add-meal' && (
        <div className="max-w-2xl bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
          <h2 className="text-xl font-extrabold text-stone-900">Add New Dish to Menu</h2>
          {successMsg && (
            <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-2xl font-bold text-sm flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              {successMsg}
            </div>
          )}
          <form onSubmit={handleAddMealSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Meal Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Shahi Paneer Thali"
                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm font-medium focus:outline-none focus:border-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Description & Ingredients</label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. 4 Phulkas, Shahi Paneer, Jeera Rice, Salad..."
                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm font-medium focus:outline-none focus:border-orange-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Price (₹)</label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm font-medium focus:outline-none focus:border-orange-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Original Price (₹)</label>
                <input
                  type="number"
                  required
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm font-medium focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Meal['category'])}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm font-medium focus:outline-none focus:border-orange-500"
                >
                  <option value="Tiffin">Tiffin</option>
                  <option value="Thali">Thali</option>
                  <option value="Breakfast">Breakfast</option>
                  <option value="Healthy">Healthy</option>
                  <option value="Snacks">Snacks</option>
                  <option value="Sweets">Sweets</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Dietary Type</label>
                <select
                  value={dietaryType}
                  onChange={(e) => setDietaryType(e.target.value as Meal['dietaryType'])}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm font-medium focus:outline-none focus:border-orange-500"
                >
                  <option value="Veg">Veg</option>
                  <option value="Non-Veg">Non-Veg</option>
                  <option value="Jain">Jain</option>
                  <option value="Vegan">Vegan</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Food Image URL</label>
              <input
                type="url"
                required
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm font-medium focus:outline-none focus:border-orange-500"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-2xl font-extrabold text-sm shadow-lg shadow-orange-600/25 transition"
            >
              Publish Meal to Menu
            </button>
          </form>
        </div>
      )}

      {/* Tab: Orders */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <h2 className="text-xl font-extrabold text-stone-900">Incoming Customer Orders</h2>
          {chefOrders.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-stone-200 text-center space-y-3">
              <p className="text-4xl">📭</p>
              <p className="font-bold text-stone-800">No orders received yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {chefOrders.map((order) => (
                <div key={order.orderId} className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-extrabold text-stone-900">{order.orderId}</h3>
                        <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-orange-100 text-orange-800">
                          {order.status}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 mt-0.5">Customer: {order.customerName} • Phone: {order.phone}</p>
                      <p className="text-xs text-stone-600 mt-1">📍 Address: {order.deliveryAddress}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.orderId, e.target.value as any)}
                        className="px-4 py-2 bg-stone-100 border border-stone-200 rounded-xl text-xs font-bold text-stone-800 focus:outline-none"
                      >
                        <option value="Placed">Placed</option>
                        <option value="Preparing">Preparing</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                      <p className="text-lg font-black text-stone-900">₹{order.totalAmount}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Earnings */}
      {activeTab === 'earnings' && (
        <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6 max-w-2xl">
          <h2 className="text-xl font-extrabold text-stone-900">Earnings & Payout Analytics</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100">
              <p className="text-xs font-extrabold uppercase text-orange-700">Total Revenue</p>
              <p className="text-3xl font-black text-stone-900 mt-1">₹{totalEarnings}</p>
            </div>
            <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
              <p className="text-xs font-extrabold uppercase text-green-700">Next Payout</p>
              <p className="text-3xl font-black text-stone-900 mt-1">₹{Math.round(totalEarnings * 0.9)}</p>
              <p className="text-[11px] text-stone-500 mt-1">After 10% platform fee</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
