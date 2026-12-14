/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, ShieldCheck, MapPin, Phone, Clock, CreditCard, ArrowLeft } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { useAuth } from '../context/AuthContext';
import { Order } from '../types';

interface CheckoutProps {
  setCurrentPage: (page: string) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ setCurrentPage }) => {
  const { cart, placeOrder } = useMarketplace();
  const { userProfile } = useAuth();

  const [address, setAddress] = useState(userProfile?.address || 'Room 402, Ganga Hostel, IIT Campus');
  const [phone, setPhone] = useState(userProfile?.phone || '+91 98765 43210');
  const [deliverySlot, setDeliverySlot] = useState('Lunch (12:30 PM - 01:30 PM)');
  const [paymentMethod, setPaymentMethod] = useState('UPI (Google Pay / PhonePe)');
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  const subtotal = cart.reduce((sum, item) => sum + item.meal.price * item.quantity, 0);
  const deliveryFee = 30;
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + taxes;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert('Your cart is empty');
      return;
    }

    const order = placeOrder({
      deliveryAddress: address,
      phone,
      deliverySlot,
      paymentMethod
    });

    setPlacedOrder(order);
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  if (placedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-4xl shadow-lg">
          ✅
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-stone-955 tracking-tight">Order Placed Successfully!</h1>
          <p className="text-stone-500 text-sm">
            Order ID: <span className="font-bold text-stone-800">{placedOrder.orderId}</span>. Your home chef has been notified and is preparing your meal with care.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-stone-200 text-left space-y-4 max-w-lg mx-auto shadow-sm">
          <h3 className="font-extrabold text-stone-900 border-b border-stone-100 pb-3">Delivery & Order Summary</h3>
          <div className="space-y-2 text-sm text-stone-600">
            <p><strong className="text-stone-800">Delivery Slot:</strong> {placedOrder.deliverySlot}</p>
            <p><strong className="text-stone-800">Delivery Address:</strong> {placedOrder.deliveryAddress}</p>
            <p><strong className="text-stone-800">Phone:</strong> {placedOrder.phone}</p>
            <p><strong className="text-stone-800">Payment:</strong> {placedOrder.paymentMethod}</p>
            <p><strong className="text-stone-800">Total Amount:</strong> ₹{placedOrder.totalAmount}</p>
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => setCurrentPage('customer-dashboard')}
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-orange-600/25 transition"
          >
            Track Order in Dashboard
          </button>
          <button
            onClick={() => setCurrentPage('home')}
            className="bg-stone-100 hover:bg-stone-200 text-stone-800 px-8 py-3.5 rounded-2xl font-bold text-sm transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="text-5xl">🛒</div>
        <h2 className="text-xl font-bold text-stone-900">Your cart is empty</h2>
        <button
          onClick={() => setCurrentPage('explore')}
          className="bg-orange-600 text-white px-6 py-3 rounded-xl font-bold text-sm"
        >
          Explore Meals
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <button 
        onClick={() => setCurrentPage('explore')}
        className="flex items-center gap-2 text-stone-600 hover:text-orange-600 font-bold text-sm transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Explore
      </button>

      <h1 className="text-3xl font-black text-stone-900 tracking-tight">Checkout & Delivery Details</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Checkout Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handlePlaceOrder} className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
            <h3 className="text-lg font-extrabold text-stone-900 border-b border-stone-100 pb-4">Shipping & Delivery Details</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Delivery Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-3.5 w-5 h-5 text-stone-400" />
                  <textarea
                    rows={3}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm font-medium focus:outline-none focus:border-orange-500"
                    placeholder="Room/Flat No, Hostel/Building Name, Landmark"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm font-medium focus:outline-none focus:border-orange-500"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Delivery Time Slot</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Lunch (12:30 PM - 01:30 PM)',
                    'Dinner (07:30 PM - 08:30 PM)'
                  ].map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => setDeliverySlot(slot)}
                      className={`p-4 rounded-2xl border text-left text-xs font-bold transition flex items-center gap-3 ${
                        deliverySlot === slot 
                          ? 'bg-orange-600 text-white border-orange-600 shadow-md' 
                          : 'bg-stone-50 text-stone-800 border-stone-200 hover:border-orange-500'
                      }`}
                    >
                      <Clock className="w-4 h-4 shrink-0" />
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Payment Method</label>
                <div className="space-y-2">
                  {[
                    'UPI (Google Pay / PhonePe / Paytm)',
                    'Credit / Debit Card',
                    'Cash on Delivery (COD)'
                  ].map((method) => (
                    <label
                      key={method}
                      className={`p-4 rounded-2xl border flex items-center gap-3 text-sm font-bold cursor-pointer transition ${
                        paymentMethod === method ? 'bg-orange-50 border-orange-500 text-orange-900' : 'bg-stone-50 border-stone-200 text-stone-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === method}
                        onChange={() => setPaymentMethod(method)}
                        className="text-orange-600 focus:ring-orange-500"
                      />
                      <CreditCard className="w-4 h-4 text-orange-600" />
                      {method}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-2xl font-extrabold text-base shadow-xl shadow-orange-600/25 transition"
            >
              Confirm & Place Order (₹{total})
            </button>
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
            <h3 className="text-lg font-extrabold text-stone-900 border-b border-stone-100 pb-4">Order Summary ({cart.length} items)</h3>

            <div className="space-y-4 max-h-80 overflow-y-auto">
              {cart.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between gap-4 text-sm">
                  <div className="flex items-center gap-3">
                    <img src={item.meal.image} alt={item.meal.title} className="w-12 h-12 rounded-xl object-cover" />
                    <div>
                      <p className="font-bold text-stone-900">{item.meal.title}</p>
                      <p className="text-xs text-stone-500">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-extrabold text-stone-900">₹{item.meal.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-4 border-t border-stone-200 text-sm text-stone-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-900">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className="font-semibold text-stone-900">₹{deliveryFee}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes & Packaging (5%)</span>
                <span className="font-semibold text-stone-900">₹{taxes}</span>
              </div>
              <div className="flex justify-between text-lg font-extrabold text-stone-900 pt-3 border-t border-stone-200">
                <span>Total</span>
                <span className="text-orange-600">₹{total}</span>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-2xl border border-green-200 flex items-center gap-3 text-xs text-green-800 font-bold">
              <ShieldCheck className="w-5 h-5 text-green-600 shrink-0" />
              100% Safe & Hygienic Delivery with contactless option available.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
