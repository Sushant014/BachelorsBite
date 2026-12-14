/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  ShieldCheck,
  MapPin,
  Phone,
  Clock,
  CreditCard,
  ShoppingBag,
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { useAuth } from '../context/AuthContext';
import { Order } from '../types';
import { Button } from '../components/ui';

interface CheckoutProps {
  setCurrentPage: (page: string) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ setCurrentPage }) => {
  const { cart, placeOrder } = useMarketplace();
  const { userProfile } = useAuth();

  const [address, setAddress] = useState(
    userProfile?.address || 'Room 402, Ganga Hostel, IIT Campus'
  );
  const [phone, setPhone] = useState(userProfile?.phone || '+91 98765 43210');
  const [deliverySlot, setDeliverySlot] = useState('Lunch (12:30 PM - 01:30 PM)');
  const [paymentMethod, setPaymentMethod] = useState('UPI (Google Pay / PhonePe / Paytm)');
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  const subtotal = cart.reduce((sum, item) => sum + item.meal.price * item.quantity, 0);
  const deliveryFee = 30;
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + taxes;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const order = placeOrder({
      deliveryAddress: address,
      phone,
      deliverySlot,
      paymentMethod,
    });

    setPlacedOrder(order);
    confetti({
      particleCount: 90,
      spread: 65,
      origin: { y: 0.65 },
    });
  };

  if (placedOrder) {
    return (
      <div className="px-4 py-10 text-center space-y-5">
        <div className="w-16 h-16 bg-[#EBF5EE] text-[#1F6E43] rounded-2xl flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
        </div>

        <div className="space-y-1.5">
          <h1 className="font-display text-2xl font-semibold text-[#1C1917]">
            Order Placed!
          </h1>
          <p className="text-xs text-[#57534E] leading-relaxed">
            Order <strong className="text-[#1C1917]">{placedOrder.orderId}</strong> has been saved in preview mode. Live payment gateway processing is not active yet.
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] text-left space-y-2.5 text-xs">
          <h2 className="font-semibold text-[#1C1917] pb-2 border-b border-[#E7E3DC]">
            Delivery Summary
          </h2>
          <p className="text-[#57534E]">
            <strong className="text-[#1C1917]">Slot:</strong> {placedOrder.deliverySlot}
          </p>
          <p className="text-[#57534E]">
            <strong className="text-[#1C1917]">Address:</strong> {placedOrder.deliveryAddress}
          </p>
          <p className="text-[#57534E]">
            <strong className="text-[#1C1917]">Phone:</strong> {placedOrder.phone}
          </p>
          <p className="text-[#57534E]">
            <strong className="text-[#1C1917]">Payment:</strong> {placedOrder.paymentMethod}
          </p>
          <p className="text-[#1C1917] font-bold pt-2 border-t border-[#E7E3DC] flex justify-between tabular-nums">
            <span>Total</span>
            <span className="text-[#D9531E]">₹{placedOrder.totalAmount}</span>
          </p>
        </div>

        <div className="space-y-2.5">
          <Button
            fullWidth
            className="min-h-[46px] rounded-xl"
            onClick={() => setCurrentPage('customer-dashboard')}
          >
            Track Order in Dashboard
          </Button>
          <Button
            variant="outline"
            fullWidth
            className="min-h-[44px] rounded-xl"
            onClick={() => setCurrentPage('home')}
          >
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="px-4 py-16 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-[#F3F0EB] text-[#78716C] flex items-center justify-center mx-auto">
          <ShoppingBag className="w-5 h-5" aria-hidden="true" />
        </div>
        <h1 className="font-display text-xl font-semibold text-[#1C1917]">Your cart is empty</h1>
        <p className="text-xs text-[#57534E]">Add a homemade meal before heading to checkout.</p>
        <Button className="min-h-[44px] rounded-xl" onClick={() => setCurrentPage('explore')}>
          Explore Meals
        </Button>
      </div>
    );
  }

  return (
    <div className="px-4 py-5 space-y-5">
      <div>
        <h1 className="font-display text-2xl font-semibold text-[#1C1917]">
          Checkout & Delivery
        </h1>
        <p className="text-xs text-[#78716C] mt-0.5">
          Confirm your slot and hostel or flat delivery address.
        </p>
      </div>

      {/* Compact Order Summary Card */}
      <div className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-3">
        <div className="flex items-center justify-between pb-2.5 border-b border-[#E7E3DC]">
          <h2 className="text-xs font-semibold text-[#1C1917]">
            Order Summary ({cart.length} {cart.length === 1 ? 'dish' : 'dishes'})
          </h2>
          <span className="text-sm font-bold text-[#D9531E] tabular-nums">₹{total}</span>
        </div>

        <div className="space-y-2.5">
          {cart.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={item.meal.image}
                  alt={item.meal.title}
                  className="w-11 h-11 rounded-xl object-cover shrink-0 border border-[#E7E3DC]"
                />
                <div className="min-w-0">
                  <p className="font-semibold text-[#1C1917] truncate">{item.meal.title}</p>
                  <p className="text-[11px] text-[#78716C]">Qty: {item.quantity}</p>
                </div>
              </div>
              <span className="font-bold text-[#1C1917] tabular-nums shrink-0">
                ₹{item.meal.price * item.quantity}
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-1.5 pt-3 border-t border-[#E7E3DC] text-xs text-[#57534E] tabular-nums">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-medium text-[#1C1917]">₹{subtotal}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery Fee</span>
            <span className="font-medium text-[#1C1917]">₹{deliveryFee}</span>
          </div>
          <div className="flex justify-between">
            <span>Taxes & Packaging (5%)</span>
            <span className="font-medium text-[#1C1917]">₹{taxes}</span>
          </div>
          <div className="flex justify-between text-sm font-bold text-[#1C1917] pt-2 border-t border-[#E7E3DC]">
            <span>Total</span>
            <span className="text-[#D9531E]">₹{total}</span>
          </div>
        </div>
      </div>

      {/* Delivery & Payment Form */}
      <form
        onSubmit={handlePlaceOrder}
        className="bg-white p-4 rounded-2xl border border-[#E7E3DC] space-y-4"
      >
        <h2 className="text-xs font-semibold text-[#1C1917] pb-2 border-b border-[#E7E3DC]">
          Delivery Details
        </h2>

        <div>
          <label
            htmlFor="checkout-address"
            className="block text-[11px] font-semibold uppercase tracking-wide text-[#57534E] mb-1.5"
          >
            Delivery Address
          </label>
          <div className="relative">
            <MapPin className="absolute left-3.5 top-3 w-4 h-4 text-[#78716C]" aria-hidden="true" />
            <textarea
              id="checkout-address"
              rows={3}
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm text-[#1C1917] focus:bg-white focus:border-[#D9531E]"
              placeholder="Room/Flat No, Hostel/Building Name, Landmark"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="checkout-phone"
            className="block text-[11px] font-semibold uppercase tracking-wide text-[#57534E] mb-1.5"
          >
            Phone Number
          </label>
          <div className="relative">
            <Phone
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#78716C]"
              aria-hidden="true"
            />
            <input
              id="checkout-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 bg-[#FAF9F7] border border-[#D6D0C6] rounded-xl text-sm text-[#1C1917] focus:bg-white focus:border-[#D9531E]"
              placeholder="+91 98765 43210"
            />
          </div>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#57534E] mb-1.5">
            Delivery Slot
          </p>
          <div className="space-y-2">
            {['Lunch (12:30 PM - 01:30 PM)', 'Dinner (07:30 PM - 08:30 PM)'].map((slot) => (
              <button
                type="button"
                key={slot}
                onClick={() => setDeliverySlot(slot)}
                className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold transition-colors flex items-center gap-2.5 cursor-pointer ${
                  deliverySlot === slot
                    ? 'bg-[#FDF3EE] text-[#D9531E] border-[#D9531E]'
                    : 'bg-[#FAF9F7] text-[#57534E] border-[#E7E3DC]'
                }`}
              >
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                {slot}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#57534E] mb-1.5">
            Payment Method (Demo Preview)
          </p>
          <div className="space-y-2">
            {[
              'UPI (Google Pay / PhonePe / Paytm)',
              'Credit / Debit Card',
              'Cash on Delivery (COD)',
            ].map((method) => (
              <label
                key={method}
                className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border flex items-center gap-2.5 text-xs font-semibold cursor-pointer transition-colors ${
                  paymentMethod === method
                    ? 'bg-[#FDF3EE] border-[#D9531E] text-[#1C1917]'
                    : 'bg-[#FAF9F7] border-[#E7E3DC] text-[#57534E]'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === method}
                  onChange={() => setPaymentMethod(method)}
                  className="accent-[#D9531E]"
                />
                <CreditCard className="w-4 h-4 text-[#D9531E] shrink-0" aria-hidden="true" />
                <span>{method}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="bg-[#EBF5EE] p-3 rounded-xl border border-[#C6E5CF] flex items-center gap-2.5 text-[11px] text-[#1F6E43] font-semibold">
          <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Hygienic spill-proof tiffin packaging with contactless handoff.</span>
        </div>

        <Button type="submit" fullWidth className="min-h-[48px] rounded-xl text-sm">
          Confirm & Place Order (₹{total})
        </Button>
      </form>
    </div>
  );
};
