/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Shield,
  ChefHat,
  Utensils,
  Package,
  AlertCircle,
  Settings,
  Trash2,
  CheckCircle2,
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Button } from '../components/ui';

export const AdminDashboard: React.FC = () => {
  const { chefs, approveChef, orders, complaints, resolveComplaint, meals, deleteMeal } =
    useMarketplace();
  const [activeTab, setActiveTab] = useState<
    'overview' | 'chefs' | 'orders' | 'complaints' | 'meals' | 'settings'
  >('overview');
  const [settingsSaved, setSettingsSaved] = useState(false);

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const openComplaints = complaints.filter((c) => c.status === 'Open').length;

  return (
    <div className="px-4 py-5 space-y-5">
      {/* Compact Banner */}
      <div className="bg-[#1C1917] text-white rounded-2xl p-5 space-y-4">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E87A48]">
            Admin Control Center
          </p>
          <h1 className="font-display text-2xl font-semibold leading-tight">
            BachelorBite Operations
          </h1>
          <p className="text-xs text-[#A8A29E]">
            Monitor kitchens, approve chefs, and resolve customer tickets.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-center">
          <div className="bg-white/5 rounded-xl py-2.5 px-2">
            <p className="text-lg font-bold text-[#E87A48] tabular-nums">₹{totalRevenue}</p>
            <p className="text-[10px] text-[#A8A29E]">GMV</p>
          </div>
          <div className="bg-white/5 rounded-xl py-2.5 px-2">
            <p className="text-lg font-bold text-[#E87A48] tabular-nums">{chefs.length}</p>
            <p className="text-[10px] text-[#A8A29E]">Chefs</p>
          </div>
          <div className="bg-white/5 rounded-xl py-2.5 px-2">
            <p className="text-lg font-bold text-[#E87A48] tabular-nums">{orders.length}</p>
            <p className="text-[10px] text-[#A8A29E]">Orders</p>
          </div>
        </div>
      </div>

      {/* Horizontal Swipeable Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
        {[
          { id: 'overview', label: 'Overview', Icon: Shield },
          { id: 'chefs', label: `Chefs (${chefs.length})`, Icon: ChefHat },
          { id: 'orders', label: `Orders (${orders.length})`, Icon: Package },
          { id: 'complaints', label: `Tickets (${openComplaints})`, Icon: AlertCircle },
          { id: 'meals', label: `Meals (${meals.length})`, Icon: Utensils },
          { id: 'settings', label: 'Settings', Icon: Settings },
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

      {/* Tab: Overview */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-1">
            <p className="text-[11px] font-semibold uppercase text-[#78716C]">Total GMV</p>
            <p className="text-2xl font-bold text-[#1C1917] tabular-nums">₹{totalRevenue}</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-1">
            <p className="text-[11px] font-semibold uppercase text-[#78716C]">Active Chefs</p>
            <p className="text-2xl font-bold text-[#1C1917] tabular-nums">{chefs.length}</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-1">
            <p className="text-[11px] font-semibold uppercase text-[#78716C]">Catalog Meals</p>
            <p className="text-2xl font-bold text-[#1C1917] tabular-nums">{meals.length}</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-1">
            <p className="text-[11px] font-semibold uppercase text-[#78716C]">Open Tickets</p>
            <p className="text-2xl font-bold text-[#D9531E] tabular-nums">{openComplaints}</p>
          </div>
        </div>
      )}

      {/* Tab: Chefs */}
      {activeTab === 'chefs' && (
        <div className="space-y-3">
          <h2 className="font-display text-lg font-semibold text-[#1C1917]">Chef Approvals</h2>
          {chefs.map((chef) => (
            <div
              key={chef.chefId}
              className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="w-12 h-12 rounded-xl object-cover shrink-0 border border-[#E7E3DC]"
                />
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm text-[#1C1917] truncate">{chef.name}</h3>
                  <p className="text-xs text-[#D9531E] font-medium truncate">{chef.kitchenName}</p>
                </div>
              </div>
              <div className="text-xs text-[#57534E] space-y-0.5">
                <p>
                  <strong className="text-[#1C1917]">FSSAI:</strong> {chef.fssaiLicense}
                </p>
                <p>
                  <strong className="text-[#1C1917]">Specialties:</strong> {chef.specialties}
                </p>
              </div>
              <div className="pt-2.5 border-t border-[#E7E3DC] flex items-center justify-between gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold ${
                    chef.isApproved
                      ? 'bg-[#EBF5EE] text-[#1F6E43]'
                      : 'bg-[#FDF3EE] text-[#D9531E]'
                  }`}
                >
                  {chef.isApproved ? 'Approved' : 'Pending'}
                </span>
                {!chef.isApproved && (
                  <Button
                    size="sm"
                    className="rounded-xl"
                    onClick={() => approveChef(chef.chefId)}
                  >
                    Approve Chef
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab: Orders */}
      {activeTab === 'orders' && (
        <div className="space-y-3">
          <h2 className="font-display text-lg font-semibold text-[#1C1917]">Platform Orders</h2>
          {orders.map((order) => (
            <div
              key={order.orderId}
              className="bg-white p-4 rounded-2xl border border-[#E7E3DC] flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex items-center flex-wrap gap-2">
                  <span className="text-sm font-bold text-[#1C1917]">{order.orderId}</span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#FDF3EE] text-[#D9531E]">
                    {order.status}
                  </span>
                </div>
                <p className="text-xs text-[#78716C] mt-0.5 truncate">
                  {order.customerName} · {order.chefName}
                </p>
              </div>
              <p className="text-base font-bold text-[#1C1917] tabular-nums shrink-0">
                ₹{order.totalAmount}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Tab: Complaints */}
      {activeTab === 'complaints' && (
        <div className="space-y-3">
          <h2 className="font-display text-lg font-semibold text-[#1C1917]">Support Tickets</h2>
          {complaints.map((c) => (
            <div
              key={c.complaintId}
              className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-bold text-[#1C1917]">{c.subject}</span>
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-semibold shrink-0 ${
                    c.status === 'Resolved'
                      ? 'bg-[#EBF5EE] text-[#1F6E43]'
                      : 'bg-[#FDF3EE] text-[#D9531E]'
                  }`}
                >
                  {c.status}
                </span>
              </div>
              <p className="text-xs text-[#57534E]">{c.message}</p>
              <div className="flex items-center justify-between pt-2 border-t border-[#E7E3DC]">
                <span className="text-[11px] text-[#78716C]">
                  {c.userName} ({c.userRole})
                </span>
                {c.status === 'Open' && (
                  <Button
                    size="sm"
                    className="rounded-xl"
                    onClick={() => resolveComplaint(c.complaintId)}
                  >
                    Resolve
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab: Meals */}
      {activeTab === 'meals' && (
        <div className="space-y-3">
          <h2 className="font-display text-lg font-semibold text-[#1C1917]">Catalog Moderation</h2>
          {meals.map((meal) => (
            <div
              key={meal.mealId}
              className="bg-white rounded-2xl border border-[#E7E3DC] p-3 flex items-center justify-between gap-3"
            >
              <img
                src={meal.image}
                alt={meal.title}
                className="w-14 h-14 rounded-xl object-cover shrink-0 border border-[#E7E3DC]"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-xs text-[#1C1917] truncate">{meal.title}</h4>
                <p className="text-[11px] text-[#78716C] truncate">By {meal.chefName}</p>
                <p className="text-xs font-bold text-[#D9531E] mt-0.5 tabular-nums">
                  ₹{meal.price}
                </p>
              </div>
              <button
                type="button"
                onClick={() => deleteMeal(meal.mealId)}
                aria-label={`Delete ${meal.title}`}
                className="w-10 h-10 rounded-xl text-[#78716C] hover:text-[#B91C1C] inline-flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Tab: Settings */}
      {activeTab === 'settings' && (
        <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-4">
          <h2 className="font-display text-lg font-semibold text-[#1C1917]">Platform Settings</h2>
          {settingsSaved && (
            <div className="bg-[#EBF5EE] border border-[#C6E5CF] text-[#1F6E43] p-3 rounded-xl text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              Settings saved locally for preview.
            </div>
          )}
          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                Platform Commission (%)
              </label>
              <input
                type="number"
                defaultValue={10}
                className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                Standard Delivery Fee (₹)
              </label>
              <input
                type="number"
                defaultValue={30}
                className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm tabular-nums"
              />
            </div>
            <Button
              fullWidth
              className="min-h-[44px] rounded-xl"
              onClick={() => setSettingsSaved(true)}
            >
              Save Changes
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
