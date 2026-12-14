/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Shield, Users, ChefHat, Utensils, Package, AlertCircle, CheckCircle2, DollarSign, Settings, Trash2 } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { useAuth } from '../context/AuthContext';

export const AdminDashboard: React.FC = () => {
  const { userProfile } = useAuth();
  const { chefs, approveChef, orders, complaints, resolveComplaint, meals, deleteMeal } = useMarketplace();
  const [activeTab, setActiveTab] = useState<'overview' | 'chefs' | 'orders' | 'complaints' | 'meals' | 'settings'>('overview');

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-stone-900 via-orange-950 to-stone-900 text-white rounded-3xl p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">Admin Control Center</span>
          <h1 className="text-3xl font-black">BachelorBite Operations</h1>
          <p className="text-stone-400 text-sm">Monitor platform health, verify chefs, and resolve support tickets.</p>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15">
          <div>
            <p className="text-2xl font-black text-orange-400">₹{totalRevenue}</p>
            <p className="text-[11px] text-stone-300 font-semibold">GMV</p>
          </div>
          <div className="border-x border-white/20 px-4">
            <p className="text-2xl font-black text-orange-400">{chefs.length}</p>
            <p className="text-[11px] text-stone-300 font-semibold">Chefs</p>
          </div>
          <div>
            <p className="text-2xl font-black text-orange-400">{orders.length}</p>
            <p className="text-[11px] text-stone-300 font-semibold">Orders</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-stone-200 pb-4 overflow-x-auto">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-6 py-3 rounded-2xl text-sm font-extrabold transition flex items-center gap-2 shrink-0 ${
            activeTab === 'overview' ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-stone-700 hover:bg-stone-100'
          }`}
        >
          <Shield className="w-4 h-4" /> Overview & Stats
        </button>
        <button
          onClick={() => setActiveTab('chefs')}
          className={`px-6 py-3 rounded-2xl text-sm font-extrabold transition flex items-center gap-2 shrink-0 ${
            activeTab === 'chefs' ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-stone-700 hover:bg-stone-100'
          }`}
        >
          <ChefHat className="w-4 h-4" /> Manage Chefs ({chefs.length})
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-6 py-3 rounded-2xl text-sm font-extrabold transition flex items-center gap-2 shrink-0 ${
            activeTab === 'orders' ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-stone-700 hover:bg-stone-100'
          }`}
        >
          <Package className="w-4 h-4" /> Platform Orders ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('complaints')}
          className={`px-6 py-3 rounded-2xl text-sm font-extrabold transition flex items-center gap-2 shrink-0 ${
            activeTab === 'complaints' ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-stone-700 hover:bg-stone-100'
          }`}
        >
          <AlertCircle className="w-4 h-4" /> Complaints ({complaints.filter(c => c.status === 'Open').length})
        </button>
        <button
          onClick={() => setActiveTab('meals')}
          className={`px-6 py-3 rounded-2xl text-sm font-extrabold transition flex items-center gap-2 shrink-0 ${
            activeTab === 'meals' ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-stone-700 hover:bg-stone-100'
          }`}
        >
          <Utensils className="w-4 h-4" /> Food Listings ({meals.length})
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`px-6 py-3 rounded-2xl text-sm font-extrabold transition flex items-center gap-2 shrink-0 ${
            activeTab === 'settings' ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-stone-700 hover:bg-stone-100'
          }`}
        >
          <Settings className="w-4 h-4" /> Platform Settings
        </button>
      </div>

      {/* Tab: Overview */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
            <p className="text-xs font-bold uppercase text-stone-400">Total Revenue (GMV)</p>
            <p className="text-3xl font-black text-stone-900">₹{totalRevenue}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
            <p className="text-xs font-bold uppercase text-stone-400">Active Chefs</p>
            <p className="text-3xl font-black text-stone-900">{chefs.length}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
            <p className="text-xs font-bold uppercase text-stone-400">Total Meals</p>
            <p className="text-3xl font-black text-stone-900">{meals.length}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
            <p className="text-xs font-bold uppercase text-stone-400">Open Tickets</p>
            <p className="text-3xl font-black text-orange-600">{complaints.filter(c => c.status === 'Open').length}</p>
          </div>
        </div>
      )}

      {/* Tab: Chefs */}
      {activeTab === 'chefs' && (
        <div className="space-y-6">
          <h2 className="text-xl font-extrabold text-stone-900">Home Chef Applications & Approvals</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {chefs.map((chef) => (
              <div key={chef.chefId} className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                <div className="flex items-center gap-4">
                  <img src={chef.image} alt={chef.name} className="w-14 h-14 rounded-2xl object-cover" />
                  <div>
                    <h3 className="font-extrabold text-stone-900">{chef.name}</h3>
                    <p className="text-xs text-orange-600 font-bold">{chef.kitchenName}</p>
                  </div>
                </div>
                <div className="space-y-1 text-xs text-stone-600">
                  <p><strong>FSSAI:</strong> {chef.fssaiLicense}</p>
                  <p><strong>Specialties:</strong> {chef.specialties}</p>
                </div>
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${chef.isApproved ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                    {chef.isApproved ? 'Approved & Active' : 'Pending Approval'}
                  </span>
                  {!chef.isApproved && (
                    <button
                      onClick={() => approveChef(chef.chefId)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition"
                    >
                      Approve
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Orders */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <h2 className="text-xl font-extrabold text-stone-900">All Platform Orders</h2>
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.orderId} className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-stone-900">{order.orderId}</span>
                    <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-orange-100 text-orange-800">{order.status}</span>
                  </div>
                  <p className="text-xs text-stone-500 mt-1">Customer: {order.customerName} • Chef: {order.chefName}</p>
                </div>
                <p className="text-lg font-black text-stone-900">₹{order.totalAmount}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Complaints */}
      {activeTab === 'complaints' && (
        <div className="space-y-6">
          <h2 className="text-xl font-extrabold text-stone-900">Support Tickets & Complaints</h2>
          <div className="space-y-4">
            {complaints.map((c) => (
              <div key={c.complaintId} className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-stone-900">{c.subject}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${c.status === 'Resolved' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                      {c.status}
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1">{c.message}</p>
                  <p className="text-[11px] text-stone-400 mt-1">By {c.userName} ({c.userRole})</p>
                </div>
                {c.status === 'Open' && (
                  <button
                    onClick={() => resolveComplaint(c.complaintId)}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition"
                  >
                    Resolve Ticket
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Meals */}
      {activeTab === 'meals' && (
        <div className="space-y-6">
          <h2 className="text-xl font-extrabold text-stone-900">Global Food Catalog Moderation</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {meals.map((meal) => (
              <div key={meal.mealId} className="bg-white rounded-3xl border border-stone-200 p-4 shadow-sm flex items-center justify-between gap-4">
                <img src={meal.image} alt={meal.title} className="w-16 h-16 rounded-2xl object-cover" />
                <div className="flex-1">
                  <h4 className="font-bold text-sm text-stone-900">{meal.title}</h4>
                  <p className="text-xs text-stone-500">By {meal.chefName}</p>
                  <p className="text-xs font-black text-orange-600 mt-1">₹{meal.price}</p>
                </div>
                <button
                  onClick={() => deleteMeal(meal.mealId)}
                  className="p-2 text-stone-400 hover:text-red-600 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Settings */}
      {activeTab === 'settings' && (
        <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6 max-w-2xl">
          <h2 className="text-xl font-extrabold text-stone-900">Platform Settings & Commission</h2>
          <div className="space-y-4 text-sm">
            <div>
              <label className="block text-xs font-bold uppercase text-stone-500 mb-1">Platform Commission Rate (%)</label>
              <input type="number" defaultValue={10} className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-stone-500 mb-1">Standard Delivery Fee (₹)</label>
              <input type="number" defaultValue={30} className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl" />
            </div>
            <button className="bg-orange-600 text-white px-6 py-3 rounded-xl font-bold text-sm">Save Changes</button>
          </div>
        </div>
      )}
    </div>
  );
};
