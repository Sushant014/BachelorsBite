/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Package, Calendar, AlertCircle, Clock, CheckCircle2, User as UserIcon, MapPin, Phone } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { useAuth } from '../context/AuthContext';

export const CustomerDashboard: React.FC = () => {
  const { userProfile } = useAuth();
  const { orders, subscriptions, complaints, submitComplaint } = useMarketplace();
  const [activeTab, setActiveTab] = useState<'orders' | 'subscriptions' | 'complaints' | 'profile'>('orders');

  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [complaintSuccess, setComplaintSuccess] = useState(false);

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userProfile) return;
    submitComplaint(subject, message, 'customer', userProfile.uid, userProfile.displayName);
    setSubject('');
    setMessage('');
    setComplaintSuccess(true);
    setTimeout(() => setComplaintSuccess(false), 4000);
  };

  const myOrders = orders.filter((o) => o.customerId === (userProfile?.uid || 'demo_customer_123'));
  const mySubs = subscriptions.filter((s) => s.customerId === (userProfile?.uid || 'demo_customer_123'));
  const myComplaints = complaints.filter((c) => c.userId === (userProfile?.uid || 'demo_customer_123'));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">Customer Portal</span>
          <h1 className="text-3xl font-black">Welcome back, {userProfile?.displayName || 'Rahul'}!</h1>
          <p className="text-orange-100 text-sm">Manage your tiffin deliveries, active meal plans, and support tickets.</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex gap-6 text-center">
          <div>
            <p className="text-2xl font-black">{myOrders.length}</p>
            <p className="text-xs text-orange-100 font-semibold">Total Orders</p>
          </div>
          <div className="border-l border-white/20 pl-6">
            <p className="text-2xl font-black">{mySubs.length}</p>
            <p className="text-xs text-orange-100 font-semibold">Active Plans</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-stone-200 pb-4 overflow-x-auto">
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-6 py-3 rounded-2xl text-sm font-extrabold transition flex items-center gap-2 shrink-0 ${
            activeTab === 'orders' ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-stone-700 hover:bg-stone-100'
          }`}
        >
          <Package className="w-4 h-4" /> My Orders ({myOrders.length})
        </button>
        <button
          onClick={() => setActiveTab('subscriptions')}
          className={`px-6 py-3 rounded-2xl text-sm font-extrabold transition flex items-center gap-2 shrink-0 ${
            activeTab === 'subscriptions' ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-stone-700 hover:bg-stone-100'
          }`}
        >
          <Calendar className="w-4 h-4" /> Meal Subscriptions ({mySubs.length})
        </button>
        <button
          onClick={() => setActiveTab('complaints')}
          className={`px-6 py-3 rounded-2xl text-sm font-extrabold transition flex items-center gap-2 shrink-0 ${
            activeTab === 'complaints' ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-stone-700 hover:bg-stone-100'
          }`}
        >
          <AlertCircle className="w-4 h-4" /> Support & Complaints ({myComplaints.length})
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`px-6 py-3 rounded-2xl text-sm font-extrabold transition flex items-center gap-2 shrink-0 ${
            activeTab === 'profile' ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-stone-700 hover:bg-stone-100'
          }`}
        >
          <UserIcon className="w-4 h-4" /> Profile & Addresses
        </button>
      </div>

      {/* Tab Content: Orders */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <h2 className="text-xl font-extrabold text-stone-900">Active & Past Orders</h2>
          {myOrders.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-stone-200 text-center space-y-3">
              <p className="text-4xl">📦</p>
              <p className="font-bold text-stone-800">No orders placed yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {myOrders.map((order) => (
                <div key={order.orderId} className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 pb-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-extrabold text-stone-900">{order.orderId}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'Out for Delivery' ? 'bg-amber-100 text-amber-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 mt-0.5">Chef: {order.chefName} • Slot: {order.deliverySlot}</p>
                    </div>
                    <p className="text-lg font-black text-stone-900">₹{order.totalAmount}</p>
                  </div>

                  <div className="space-y-2">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm text-stone-700">
                        <span>{item.meal.title} × {item.quantity}</span>
                        <span className="font-semibold">₹{item.meal.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-orange-600" /> {order.deliveryAddress}</span>
                    <span className="font-bold text-stone-800">{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: Subscriptions */}
      {activeTab === 'subscriptions' && (
        <div className="space-y-6">
          <h2 className="text-xl font-extrabold text-stone-900">Your Active Meal Subscriptions</h2>
          {mySubs.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-stone-200 text-center space-y-3">
              <p className="text-4xl">📅</p>
              <p className="font-bold text-stone-800">No active meal subscriptions</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mySubs.map((sub) => (
                <div key={sub.subId} className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-bold bg-orange-100 text-orange-800 px-3 py-1 rounded-full">{sub.planType}</span>
                      <h3 className="font-extrabold text-lg text-stone-900 mt-2">{sub.mealTitle}</h3>
                      <p className="text-xs text-stone-500">By {sub.chefName}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-green-100 text-green-800">
                      {sub.status}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-stone-600 pt-2 border-t border-stone-100">
                    <p><strong>Start Date:</strong> {sub.startDate}</p>
                    <p><strong>End Date:</strong> {sub.endDate}</p>
                    <p><strong>Delivery Slot:</strong> {sub.deliveryTime}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: Complaints */}
      {activeTab === 'complaints' && (
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
            <h2 className="text-xl font-extrabold text-stone-900">Raise a Support Ticket / Complaint</h2>
            {complaintSuccess && (
              <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-2xl font-bold text-sm flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                Support ticket submitted successfully! Our team will resolve it shortly.
              </div>
            )}
            <form onSubmit={handleComplaintSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Subject</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Delivery delayed / Food quality feedback"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm font-medium focus:outline-none focus:border-orange-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Message / Details</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your issue or feedback in detail..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm font-medium focus:outline-none focus:border-orange-500"
                />
              </div>
              <button
                type="submit"
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-2xl font-bold text-sm shadow-md transition"
              >
                Submit Support Ticket
              </button>
            </form>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-extrabold text-stone-900">Your Tickets</h3>
            {myComplaints.map((c) => (
              <div key={c.complaintId} className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-stone-900">{c.subject}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${c.status === 'Resolved' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                      {c.status}
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1">{c.message}</p>
                </div>
                <span className="text-xs text-stone-400">{new Date(c.createdAt).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab Content: Profile */}
      {activeTab === 'profile' && (
        <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6 max-w-2xl">
          <h2 className="text-xl font-extrabold text-stone-900">Customer Profile Details</h2>
          <div className="space-y-4 text-sm text-stone-700">
            <div>
              <label className="block text-xs font-bold uppercase text-stone-400 mb-1">Full Name</label>
              <p className="font-bold text-stone-900 bg-stone-50 p-3 rounded-xl border border-stone-200">{userProfile?.displayName}</p>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-stone-400 mb-1">Email Address</label>
              <p className="font-bold text-stone-900 bg-stone-50 p-3 rounded-xl border border-stone-200">{userProfile?.email}</p>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-stone-400 mb-1">Phone Number</label>
              <p className="font-bold text-stone-900 bg-stone-50 p-3 rounded-xl border border-stone-200">{userProfile?.phone || '+91 98765 43210'}</p>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-stone-400 mb-1">Default Delivery Address</label>
              <p className="font-bold text-stone-900 bg-stone-50 p-3 rounded-xl border border-stone-200">{userProfile?.address || 'Room 402, Ganga Hostel, IIT Campus'}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
