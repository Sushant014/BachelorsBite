/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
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
      className="fixed inset-0 z-50 bg-[#1C1917]/55 backdrop-blur-xs flex items-end justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div className="w-full max-w-[430px] bg-white rounded-t-3xl shadow-2xl max-h-[88dvh] flex flex-col pb-[env(safe-area-inset-bottom)]">
        {/* Bottom Sheet Drag Handle */}
        <div className="w-10 h-1.5 bg-[#D6D0C6] rounded-full mx-auto mt-3 mb-1.5 shrink-0" />

        {/* Sheet Header */}
        <div className="px-5 py-3 border-b border-[#E7E3DC] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D9531E]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-semibold text-[#1C1917]">
                Your Food Cart
              </h2>
              <p className="text-[11px] text-[#78716C] tabular-nums">
                {cartCount} {cartCount === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-[#57534E] hover:bg-[#F3F0EB] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Cart Items */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#D6D0C6] mx-auto" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                Your cart is empty
              </h3>
              <p className="text-xs text-[#57534E] max-w-[260px] mx-auto leading-relaxed">
                Explore fresh homemade thalis, tiffins, healthy bowls, and snacks from local home chefs.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-medium text-[#78716C] hover:text-[#B84315] py-1 cursor-pointer"
                >
                  Clear cart
                </button>
              </div>

              {cart.map((item) => {
                const subType = item.subscriptionType || 'One-Time';
                return (
                  <div
                    key={`${item.meal.mealId}-${subType}`}
                    className="flex gap-3 p-3.5 rounded-2xl bg-[#FAF9F7] border border-[#E7E3DC]"
                  >
                    <ImageFrame
                      src={item.meal.image}
                      alt={item.meal.title}
                      fallbackTitle={item.meal.title}
                      aspectClass="aspect-square"
                      className="w-18 h-18 rounded-xl shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-sans text-sm font-semibold text-[#1C1917] leading-snug truncate">
                          {item.meal.title}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.meal.mealId, subType)}
                          aria-label={`Remove ${item.meal.title}`}
                          className="min-h-[32px] min-w-[32px] -mt-1 -mr-1 inline-flex items-center justify-center text-[#78716C] hover:text-[#B91C1C] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs text-[#78716C] truncate">
                        {item.meal.chefName} · ₹{item.meal.price} each
                      </p>

                      {subType !== 'One-Time' && (
                        <p className="text-[11px] font-medium text-[#D9531E] mt-0.5">{subType}</p>
                      )}

                      <div className="flex items-center justify-between mt-2.5">
                        <div className="inline-flex items-center border border-[#D6D0C6] rounded-xl bg-white overflow-hidden">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.meal.mealId, item.quantity - 1, subType)
                            }
                            aria-label={`Decrease quantity of ${item.meal.title}`}
                            className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center text-[#57534E] active:bg-[#F3F0EB] cursor-pointer"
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
                            className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center text-[#57534E] active:bg-[#F3F0EB] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-bold text-sm text-[#1C1917] tabular-nums">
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

        {/* Pinned Checkout Footer */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-[#E7E3DC] bg-[#FAF9F7] space-y-3 shrink-0">
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                placeholder="Promo code (try GHAR100)"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                aria-label="Promo code"
                className="flex-1 min-h-[44px] px-3 py-2 text-xs bg-white border border-[#D6D0C6] rounded-xl text-[#1C1917] placeholder:text-[#78716C] focus:border-[#D9531E]"
              />
              <Button type="submit" variant="secondary" size="md">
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

            <div className="space-y-1 text-xs text-[#57534E] pt-2 border-t border-[#E7E3DC] tabular-nums">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-[#1C1917]">₹{cartSubtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery & taxes</span>
                <span className="font-semibold text-[#1C1917]">₹{deliveryFee + taxes}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#1F6E43] font-medium">
                  <span>Promo discount</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-[#1C1917] pt-1.5 border-t border-[#E7E3DC]">
                <span>Total</span>
                <span className="text-[#D9531E]">₹{total}</span>
              </div>
            </div>

            <Button
              size="lg"
              fullWidth
              className="rounded-xl"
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
