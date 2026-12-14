/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Meal, ChefProfile, CartItem, Order, Subscription, Complaint } from '../types';
import { SAMPLE_MEALS } from '../data/sampleMeals';
import { fetchMealsCatalog } from '../services/mealsService';

const CART_STORAGE_KEY = 'bachelorbite_cart_v1';

interface MarketplaceContextType {
  meals: Meal[];
  mealsSource: 'sample' | 'firestore';
  mealsLoading: boolean;
  chefs: ChefProfile[];
  cart: CartItem[];
  cartSubtotal: number;
  cartCount: number;
  orders: Order[];
  subscriptions: Subscription[];
  complaints: Complaint[];
  addToCart: (
    meal: Meal,
    subscriptionType?: CartItem['subscriptionType'],
    quantity?: number
  ) => boolean;
  removeFromCart: (mealId: string, subscriptionType?: CartItem['subscriptionType']) => void;
  updateCartQuantity: (
    mealId: string,
    quantity: number,
    subscriptionType?: CartItem['subscriptionType']
  ) => void;
  clearCart: () => void;
  placeOrder: (details: {
    deliveryAddress: string;
    phone: string;
    deliverySlot: string;
    paymentMethod: string;
  }) => Order;
  createSubscription: (
    mealTitle: string,
    chefName: string,
    planType: 'Daily (1 Day)' | 'Weekly (6 Days)' | 'Monthly (26 Days)'
  ) => void;
  addMeal: (meal: Omit<Meal, 'mealId' | 'createdAt'>) => void;
  updateMeal: (mealId: string, updates: Partial<Meal>) => void;
  deleteMeal: (mealId: string) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  submitComplaint: (
    subject: string,
    message: string,
    userRole: 'customer' | 'chef',
    userId: string,
    userName: string
  ) => void;
  resolveComplaint: (complaintId: string) => void;
  approveChef: (chefId: string) => void;
}

const initialChefs: ChefProfile[] = [
  {
    chefId: 'chef_1',
    userId: 'demo_chef_123',
    name: 'Aunty Sharma',
    kitchenName: 'Aunty Sharma’s Homestyle Kitchen',
    location: 'Powai, Mumbai',
    bio: 'Cooking with pure ghee and family recipes for students and working professionals away from home.',
    image: '/src/assets/images/chef_aunty_sharma_1797278650669.jpg',
    fssaiLicense: '22721145000189',
    specialties: 'North Indian Thali, Rajma Chawal, Stuffed Parathas',
    isApproved: true,
    rating: 4.9,
    totalReviews: 320,
    createdAt: new Date().toISOString(),
  },
  {
    chefId: 'chef_2',
    userId: 'demo_chef_456',
    name: 'Chef Rajesh Gupta',
    kitchenName: 'Gupta’s Pure Veg Tiffins',
    location: 'Kothrud, Pune',
    bio: 'Satvik Maharashtrian and North Indian daily tiffins delivered hot and punctual for lunch and dinner.',
    image: '/src/assets/images/hero_tiffin_spread_1797278646803.jpg',
    fssaiLicense: '21522089000412',
    specialties: 'Dal Khichdi, Poha, Gujarati Thali, Moong Dal Halwa',
    isApproved: true,
    rating: 4.8,
    totalReviews: 210,
    createdAt: new Date().toISOString(),
  },
  {
    chefId: 'chef_3',
    userId: 'demo_chef_789',
    name: 'Meenakshi Iyer',
    kitchenName: 'South Spice Homestyle Meals',
    location: 'Indiranagar, Bengaluru',
    bio: 'Authentic soft idlis, crisp medu vadas, freshly ground coconut chutney, and comforting sambar meals.',
    image: '/src/assets/images/chef_meenakshi_iyer_1797278653797.jpg',
    fssaiLicense: '22421980000155',
    specialties: 'Idli Vada Sambar, Curd Rice, Rasam Meals, Payasam',
    isApproved: true,
    rating: 4.9,
    totalReviews: 185,
    createdAt: new Date().toISOString(),
  },
];

function loadSavedCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof item === 'object' &&
        Boolean(item.meal?.mealId) &&
        typeof item.quantity === 'number' &&
        item.quantity > 0 &&
        item.meal.isAvailable !== false
    );
  } catch {
    return [];
  }
}

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export const MarketplaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [meals, setMeals] = useState<Meal[]>(SAMPLE_MEALS);
  const [mealsSource, setMealsSource] = useState<'sample' | 'firestore'>('sample');
  const [mealsLoading, setMealsLoading] = useState<boolean>(true);
  const [chefs, setChefs] = useState<ChefProfile[]>(initialChefs);
  const [cart, setCart] = useState<CartItem[]>(loadSavedCart);
  const [orders, setOrders] = useState<Order[]>([
    {
      orderId: 'ORD-9821',
      customerId: 'demo_customer_123',
      customerName: 'Rahul Sharma',
      chefId: 'chef_1',
      chefName: 'Aunty Sharma',
      items: [{ meal: SAMPLE_MEALS[0], quantity: 1, subscriptionType: 'One-Time' }],
      totalAmount: 140,
      status: 'Out for Delivery',
      deliveryAddress: 'Room 402, Ganga Hostel, IIT Campus',
      phone: '+91 98765 43210',
      deliverySlot: 'Lunch (12:30 PM - 01:30 PM)',
      paymentMethod: 'UPI (Google Pay / PhonePe)',
      createdAt: new Date().toISOString(),
    },
  ]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([
    {
      subId: 'SUB-5541',
      customerId: 'demo_customer_123',
      customerName: 'Rahul Sharma',
      mealTitle: 'Deluxe Homestyle Thali (Monthly Tiffin)',
      chefName: 'Aunty Sharma',
      planType: 'Monthly (26 Days)',
      status: 'Active',
      startDate: '2026-12-01',
      endDate: '2026-12-27',
      deliveryTime: 'Lunch (1:00 PM)',
    },
  ]);
  const [complaints, setComplaints] = useState<Complaint[]>([
    {
      complaintId: 'CMP-101',
      userId: 'demo_customer_123',
      userName: 'Rahul Sharma',
      userRole: 'customer',
      subject: 'Delivery delayed by 15 mins',
      message: 'The delivery partner needed clearer gate instructions. Please update landmark details.',
      status: 'Open',
      createdAt: new Date().toISOString(),
    },
  ]);

  // Firestore-ready catalog hydration (runs once on mount; falls back to SAMPLE_MEALS)
  useEffect(() => {
    let active = true;
    fetchMealsCatalog().then((result) => {
      if (!active) return;
      setMeals(result.meals);
      setMealsSource(result.source);
      setMealsLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  // Persist cart to localStorage across navigation and page refreshes
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [cart]);

  const cartSubtotal = cart.reduce((sum, item) => sum + item.meal.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (
    meal: Meal,
    subscriptionType: CartItem['subscriptionType'] = 'One-Time',
    quantity = 1
  ): boolean => {
    if (!meal.isAvailable || quantity <= 0) {
      return false;
    }

    const safeQty = Math.max(1, Math.min(20, Math.floor(quantity)));
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.meal.mealId === meal.mealId && (item.subscriptionType || 'One-Time') === subscriptionType
      );
      if (existing) {
        return prev.map((item) =>
          item.meal.mealId === meal.mealId && (item.subscriptionType || 'One-Time') === subscriptionType
            ? { ...item, meal, quantity: item.quantity + safeQty }
            : item
        );
      }
      return [...prev, { meal, quantity: safeQty, subscriptionType }];
    });
    return true;
  };

  const removeFromCart = (mealId: string, subscriptionType?: CartItem['subscriptionType']) => {
    setCart((prev) =>
      prev.filter((item) => {
        if (item.meal.mealId !== mealId) return true;
        if (subscriptionType && (item.subscriptionType || 'One-Time') !== subscriptionType) {
          return true;
        }
        return false;
      })
    );
  };

  const updateCartQuantity = (
    mealId: string,
    quantity: number,
    subscriptionType?: CartItem['subscriptionType']
  ) => {
    if (quantity <= 0) {
      removeFromCart(mealId, subscriptionType);
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        const matchesId = item.meal.mealId === mealId;
        const matchesType = !subscriptionType || (item.subscriptionType || 'One-Time') === subscriptionType;
        return matchesId && matchesType ? { ...item, quantity } : item;
      })
    );
  };

  const clearCart = () => setCart([]);

  const placeOrder = (details: {
    deliveryAddress: string;
    phone: string;
    deliverySlot: string;
    paymentMethod: string;
  }) => {
    const totalAmount = cart.reduce((sum, item) => sum + item.meal.price * item.quantity, 0);
    const newOrder: Order = {
      orderId: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      customerId: 'demo_customer_123',
      customerName: 'Rahul Sharma',
      chefId: cart[0]?.meal.chefId || 'chef_1',
      chefName: cart[0]?.meal.chefName || 'Aunty Sharma',
      items: [...cart],
      totalAmount,
      status: 'Placed',
      deliveryAddress: details.deliveryAddress,
      phone: details.phone,
      deliverySlot: details.deliverySlot,
      paymentMethod: details.paymentMethod,
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const createSubscription = (
    mealTitle: string,
    chefName: string,
    planType: 'Daily (1 Day)' | 'Weekly (6 Days)' | 'Monthly (26 Days)'
  ) => {
    const durationDays = planType.includes('Daily') ? 1 : planType.includes('Weekly') ? 7 : 30;
    const newSub: Subscription = {
      subId: `SUB-${Math.floor(1000 + Math.random() * 9000)}`,
      customerId: 'demo_customer_123',
      customerName: 'Rahul Sharma',
      mealTitle,
      chefName,
      planType,
      status: 'Active',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + durationDays * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      deliveryTime: 'Lunch (12:30 PM)',
    };
    setSubscriptions((prev) => [newSub, ...prev]);
  };

  const addMeal = (mealData: Omit<Meal, 'mealId' | 'createdAt'>) => {
    const newMeal: Meal = {
      ...mealData,
      mealId: `meal_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setMeals((prev) => [newMeal, ...prev]);
  };

  const updateMeal = (mealId: string, updates: Partial<Meal>) => {
    setMeals((prev) => prev.map((m) => (m.mealId === mealId ? { ...m, ...updates } : m)));
  };

  const deleteMeal = (mealId: string) => {
    setMeals((prev) => prev.filter((m) => m.mealId !== mealId));
    setCart((prev) => prev.filter((item) => item.meal.mealId !== mealId));
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) => prev.map((o) => (o.orderId === orderId ? { ...o, status } : o)));
  };

  const submitComplaint = (
    subject: string,
    message: string,
    userRole: 'customer' | 'chef',
    userId: string,
    userName: string
  ) => {
    const newComplaint: Complaint = {
      complaintId: `CMP-${Math.floor(100 + Math.random() * 900)}`,
      userId,
      userName,
      userRole,
      subject,
      message,
      status: 'Open',
      createdAt: new Date().toISOString(),
    };
    setComplaints((prev) => [newComplaint, ...prev]);
  };

  const resolveComplaint = (complaintId: string) => {
    setComplaints((prev) =>
      prev.map((c) => (c.complaintId === complaintId ? { ...c, status: 'Resolved' } : c))
    );
  };

  const approveChef = (chefId: string) => {
    setChefs((prev) => prev.map((ch) => (ch.chefId === chefId ? { ...ch, isApproved: true } : ch)));
  };

  return (
    <MarketplaceContext.Provider
      value={{
        meals,
        mealsSource,
        mealsLoading,
        chefs,
        cart,
        cartSubtotal,
        cartCount,
        orders,
        subscriptions,
        complaints,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        placeOrder,
        createSubscription,
        addMeal,
        updateMeal,
        deleteMeal,
        updateOrderStatus,
        submitComplaint,
        resolveComplaint,
        approveChef,
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
};
