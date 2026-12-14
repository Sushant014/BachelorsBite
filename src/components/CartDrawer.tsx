/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Button, ImageFrame } from './ui';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  onProceedToCheckout,
}) => {
  const { cart, cartSubtotal, cartCount, removeFromCart, updateCartQuantity, clearCart } =
    useMarketplace();
  const [promoCode, setPromoCode] = useState('');
  const [discountRate, setDiscountRate] = useState(0);
  const [promoMessage, setPromoMessage] = useState<{ text: string; valid: boolean } | null>(null);

  if (!isOpen) return null;

  const deliveryFee = cartSubtotal > 0 ? 30 : 0;
  const taxes = Math.round(cartSubtotal * 0.05);
  const discount = Math.round(cartSubtotal * discountRate);
  const total = Math.max(0, cartSubtotal + deliveryFee + taxes - discount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'GHAR100' || code === 'BACHELOR10') {
      setDiscountRate(0.15);
      setPromoMessage({ text: '15% discount applied.', valid: true });
    } else {
      setDiscountRate(0);
      setPromoMessage({ text: 'Invalid code. Try GHAR100 for 15% off.', valid: false });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-[#1C1917]/50 backdrop-blur-xs flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#E7E3DC]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E7E3DC] flex items-center justify-between bg-[#FAF9F7]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D9531E]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-semibold text-[#1C1917]">
                Your Food Cart
              </h2>
              <p className="text-xs text-[#78716C] tabular-nums">
                {cartCount} {cartCount === 1 ? 'item' : 'items'} saved across sessions
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-[#57534E] hover:bg-[#F3F0EB] hover:text-[#1C1917] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-20 space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#D6D0C6] mx-auto" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                Your cart is empty
              </h3>
              <p className="text-sm text-[#57534E] max-w-xs mx-auto leading-relaxed">
                Explore homemade thalis, tiffins, healthy bowls, and desserts from local home chefs.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-medium text-[#78716C] hover:text-[#B84315] transition-colors cursor-pointer"
                >
                  Clear cart
                </button>
              </div>

              {cart.map((item) => {
                const subType = item.subscriptionType || 'One-Time';
                return (
                  <div
                    key={`${item.meal.mealId}-${subType}`}
                    className="flex gap-4 p-4 rounded-xl bg-[#FAF9F7] border border-[#E7E3DC]"
                  >
                    <ImageFrame
                      src={item.meal.image}
                      alt={item.meal.title}
                      fallbackTitle={item.meal.title}
                      aspectClass="aspect-square"
                      className="w-20 h-20 rounded-lg shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-sans text-sm font-semibold text-[#1C1917] leading-snug truncate">
                          {item.meal.title}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.meal.mealId, subType)}
                          aria-label={`Remove ${item.meal.title} from cart`}
                          className="text-[#78716C] hover:text-[#B91C1C] transition-colors shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs text-[#78716C] mt-0.5 truncate">
                        {item.meal.chefName} · ₹{item.meal.price} each
                      </p>

                      {subType !== 'One-Time' && (
                        <p className="text-xs font-medium text-[#D9531E] mt-1">{subType}</p>
                      )}

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#D6D0C6] rounded-lg bg-white overflow-hidden">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.meal.mealId, item.quantity - 1, subType)
                            }
                            aria-label={`Decrease quantity of ${item.meal.title}`}
                            className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center text-[#57534E] hover:bg-[#F3F0EB] hover:text-[#1C1917] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums text-[#1C1917]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.meal.mealId, item.quantity + 1, subType)
                            }
                            aria-label={`Increase quantity of ${item.meal.title}`}
                            className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center text-[#57534E] hover:bg-[#F3F0EB] hover:text-[#1C1917] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-semibold text-sm text-[#1C1917] tabular-nums">
                          ₹{item.meal.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-[#E7E3DC] bg-[#FAF9F7] space-y-4">
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                placeholder="Promo code (try GHAR100)"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                aria-label="Promo code"
                className="flex-1 min-h-[40px] px-3 py-2 text-sm bg-white border border-[#D6D0C6] rounded-lg text-[#1C1917] placeholder:text-[#78716C] focus:border-[#D9531E]"
              />
              <Button type="submit" variant="secondary" size="sm">
                Apply
              </Button>
            </form>

            {promoMessage && (
              <p
                className={`text-xs font-medium ${
                  promoMessage.valid ? 'text-[#1F6E43]' : 'text-[#B91C1C]'
                }`}
              >
                {promoMessage.text}
              </p>
            )}

            <div className="space-y-1.5 text-sm text-[#57534E] pt-3 border-t border-[#E7E3DC] tabular-nums">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-[#1C1917]">₹{cartSubtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery fee</span>
                <span className="font-semibold text-[#1C1917]">₹{deliveryFee}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes & packaging (5%)</span>
                <span className="font-semibold text-[#1C1917]">₹{taxes}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#1F6E43] font-medium">
                  <span>Promo discount (15%)</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-[#1C1917] pt-2.5 border-t border-[#E7E3DC]">
                <span>Total</span>
                <span className="text-[#D9531E]">₹{total}</span>
              </div>
            </div>

            <Button
              size="lg"
              fullWidth
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
