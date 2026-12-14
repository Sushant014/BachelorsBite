/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  Package,
  Calendar,
  AlertCircle,
  CheckCircle2,
  User as UserIcon,
  MapPin,
  Pause,
  Play,
  XCircle,
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui';

export type CustomerDashboardTab = 'orders' | 'subscriptions' | 'complaints' | 'profile';

interface CustomerDashboardProps {
  initialTab?: CustomerDashboardTab;
  onBrowsePlans?: () => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  initialTab = 'orders',
  onBrowsePlans,
}) => {
  const { firebaseUser, userProfile } = useAuth();
  const {
    orders,
    subscriptions,
    complaints,
    submitComplaint,
    updateSubscriptionStatus,
  } = useMarketplace();
  const [activeTab, setActiveTab] = useState<CustomerDashboardTab>(initialTab);

  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [complaintSuccess, setComplaintSuccess] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const activeUid = firebaseUser?.uid || userProfile?.uid || 'demo_customer_123';
  const activeName = userProfile?.displayName || firebaseUser?.displayName || 'Rahul';

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitComplaint(subject, message, 'customer', activeUid, activeName);
    setSubject('');
    setMessage('');
    setComplaintSuccess(true);
    setTimeout(() => setComplaintSuccess(false), 4000);
  };

  const myOrders = orders.filter((o) => o.customerId === activeUid);
  const mySubs = subscriptions.filter((s) => s.customerId === activeUid);
  const activeSubsCount = mySubs.filter((s) => s.status === 'Active').length;
  const myComplaints = complaints.filter((c) => c.userId === activeUid);

  return (
    <div className="px-4 py-5 space-y-5">
      {/* Compact Mobile Header Card */}
      <div className="bg-[#1C1917] rounded-2xl p-5 text-white space-y-4">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E87A48]">
            Customer Portal
          </p>
          <h1 className="font-display text-2xl font-semibold leading-tight">Hi, {activeName}</h1>
          <p className="text-xs text-[#D6D0C6]">
            Track your tiffin orders, meal plans, and support tickets.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-white/10">
          <div className="bg-white/5 rounded-xl p-3">
            <p className="text-xl font-bold tabular-nums">{myOrders.length}</p>
            <p className="text-[11px] text-[#A8A29E]">Total Orders</p>
          </div>
          <div className="bg-white/5 rounded-xl p-3">
            <p className="text-xl font-bold tabular-nums">{activeSubsCount}</p>
            <p className="text-[11px] text-[#A8A29E]">Active Plans</p>
          </div>
        </div>
      </div>

      {/* Horizontal Swipeable Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
        {[
          { id: 'orders', label: `Orders (${myOrders.length})`, Icon: Package },
          { id: 'subscriptions', label: `Plans (${mySubs.length})`, Icon: Calendar },
          { id: 'complaints', label: `Support (${myComplaints.length})`, Icon: AlertCircle },
          { id: 'profile', label: 'Profile', Icon: UserIcon },
        ].map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id as CustomerDashboardTab)}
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

      {/* Tab Content: Orders */}
      {activeTab === 'orders' && (
        <div className="space-y-3.5">
          <h2 className="font-display text-lg font-semibold text-[#1C1917]">
            Active & Past Orders
          </h2>
          {myOrders.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl border border-[#E7E3DC] text-center space-y-1.5">
              <p className="text-sm font-semibold text-[#1C1917]">No orders placed yet</p>
              <p className="text-xs text-[#78716C]">Your homemade meal orders will appear here.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {myOrders.map((order) => (
                <div
                  key={order.orderId}
                  className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-3"
                >
                  <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-[#E7E3DC]">
                    <div>
                      <div className="flex items-center flex-wrap gap-2">
                        <h3 className="text-sm font-bold text-[#1C1917]">{order.orderId}</h3>
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                            order.status === 'Delivered'
                              ? 'bg-[#EBF5EE] text-[#1F6E43]'
                              : 'bg-[#FDF3EE] text-[#D9531E]'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#78716C] mt-0.5">
                        {order.chefName} · {order.deliverySlot}
                      </p>
                    </div>
                    <p className="text-base font-bold text-[#1C1917] tabular-nums shrink-0">
                      ₹{order.totalAmount}
                    </p>
                  </div>

                  <div className="space-y-1">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-xs text-[#57534E]">
                        <span>
                          {item.meal.title} × {item.quantity}
                        </span>
                        <span className="font-semibold text-[#1C1917] tabular-nums">
                          ₹{item.meal.price * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2.5 border-t border-[#E7E3DC] flex items-center justify-between gap-2 text-[11px] text-[#78716C]">
                    <span className="flex items-center gap-1 truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#D9531E] shrink-0" aria-hidden="true" />
                      <span className="truncate">{order.deliveryAddress}</span>
                    </span>
                    <span className="font-medium text-[#1C1917] shrink-0">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: Subscriptions */}
      {activeTab === 'subscriptions' && (
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-semibold text-[#1C1917]">
              Your Meal Subscriptions
            </h2>
            {onBrowsePlans && (
              <Button size="sm" variant="outline" className="rounded-xl" onClick={onBrowsePlans}>
                + New Plan
              </Button>
            )}
          </div>

          {mySubs.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl border border-[#E7E3DC] text-center space-y-3">
              <p className="text-sm font-semibold text-[#1C1917]">No meal subscriptions yet</p>
              <p className="text-xs text-[#78716C]">
                Choose a daily, weekly, or monthly homemade tiffin plan.
              </p>
              {onBrowsePlans && (
                <Button size="sm" className="min-h-[42px] rounded-xl" onClick={onBrowsePlans}>
                  Browse Tiffin Plans
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {mySubs.map((sub) => (
                <div
                  key={sub.subId}
                  className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-3"
                >
                  <div className="flex justify-between items-start gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#D9531E]">{sub.planType}</p>
                      <h3 className="font-display text-base font-semibold text-[#1C1917] mt-0.5 leading-snug">
                        {sub.mealTitle}
                      </h3>
                      <p className="text-xs text-[#78716C]">By {sub.chefName}</p>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold shrink-0 ${
                        sub.status === 'Active'
                          ? 'bg-[#EBF5EE] text-[#1F6E43]'
                          : sub.status === 'Paused'
                            ? 'bg-[#FDF3EE] text-[#D9531E]'
                            : 'bg-[#F3F0EB] text-[#78716C]'
                      }`}
                    >
                      {sub.status}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs text-[#57534E] pt-2.5 border-t border-[#E7E3DC] tabular-nums">
                    <div className="flex justify-between">
                      <span className="text-[#78716C]">Dates</span>
                      <span className="font-medium text-[#1C1917]">
                        {sub.startDate} → {sub.endDate}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#78716C]">Delivery Slot</span>
                      <span className="font-medium text-[#1C1917]">{sub.deliveryTime}</span>
                    </div>
                    {typeof sub.price === 'number' && sub.price > 0 && (
                      <div className="flex justify-between">
                        <span className="text-[#78716C]">Plan Total</span>
                        <span className="font-bold text-[#1C1917]">₹{sub.price}</span>
                      </div>
                    )}
                  </div>

                  {sub.status !== 'Cancelled' && (
                    <div className="pt-2.5 border-t border-[#E7E3DC] grid grid-cols-2 gap-2">
                      {sub.status === 'Active' ? (
                        <button
                          type="button"
                          onClick={() => updateSubscriptionStatus(sub.subId, 'Paused')}
                          className="min-h-[40px] px-3 rounded-xl border border-[#D6D0C6] bg-[#FAF9F7] text-xs font-semibold text-[#1C1917] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Pause className="w-3.5 h-3.5 text-[#D9531E]" aria-hidden="true" />
                          Pause Plan
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => updateSubscriptionStatus(sub.subId, 'Active')}
                          className="min-h-[40px] px-3 rounded-xl bg-[#1F6E43] text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          Resume Plan
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => updateSubscriptionStatus(sub.subId, 'Cancelled')}
                        className="min-h-[40px] px-3 rounded-xl border border-[#FECACA] bg-[#FEF2F2] text-xs font-semibold text-[#B91C1C] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: Complaints */}
      {activeTab === 'complaints' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#1C1917]">
              Raise a Support Ticket
            </h2>
            {complaintSuccess && (
              <div className="bg-[#EBF5EE] border border-[#C6E5CF] text-[#1F6E43] p-3 rounded-xl font-semibold text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                Support ticket submitted! Our team will review it shortly.
              </div>
            )}
            <form onSubmit={handleComplaintSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Delivery slot update / Meal feedback"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm focus:bg-white focus:border-[#D9531E]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase text-[#57534E] mb-1">
                  Details
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe your issue or feedback..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm focus:bg-white focus:border-[#D9531E]"
                />
              </div>
              <Button type="submit" fullWidth className="min-h-[44px] rounded-xl">
                Submit Support Ticket
              </Button>
            </form>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-display text-base font-semibold text-[#1C1917]">Your Tickets</h3>
            {myComplaints.map((c) => (
              <div
                key={c.complaintId}
                className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#1C1917]">{c.subject}</span>
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                      c.status === 'Resolved'
                        ? 'bg-[#EBF5EE] text-[#1F6E43]'
                        : 'bg-[#FDF3EE] text-[#D9531E]'
                    }`}
                  >
                    {c.status}
                  </span>
                </div>
                <p className="text-xs text-[#57534E]">{c.message}</p>
                <p className="text-[11px] text-[#78716C]">
                  {new Date(c.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab Content: Profile */}
      {activeTab === 'profile' && (
        <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-3.5">
          <h2 className="font-display text-lg font-semibold text-[#1C1917]">Profile Details</h2>
          <div className="space-y-3 text-xs">
            <div>
              <p className="text-[11px] font-semibold uppercase text-[#78716C] mb-1">Full Name</p>
              <p className="font-semibold text-[#1C1917] bg-[#FAF9F7] p-3 rounded-xl border border-[#E7E3DC]">
                {activeName}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase text-[#78716C] mb-1">Email</p>
              <p className="font-semibold text-[#1C1917] bg-[#FAF9F7] p-3 rounded-xl border border-[#E7E3DC]">
                {userProfile?.email || firebaseUser?.email || 'rahul.student@bachelorbite.com'}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase text-[#78716C] mb-1">Phone</p>
              <p className="font-semibold text-[#1C1917] bg-[#FAF9F7] p-3 rounded-xl border border-[#E7E3DC]">
                {userProfile?.phone || '+91 98765 43210'}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase text-[#78716C] mb-1">
                Default Address
              </p>
              <p className="font-semibold text-[#1C1917] bg-[#FAF9F7] p-3 rounded-xl border border-[#E7E3DC]">
                {userProfile?.address || 'Room 402, Ganga Hostel, IIT Campus'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
