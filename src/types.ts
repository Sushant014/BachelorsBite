/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'customer' | 'chef' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  phone?: string;
  address?: string;
  createdAt: string;
}

export interface ChefProfile {
  chefId: string;
  userId: string;
  name: string;
  kitchenName: string;
  location?: string;
  bio: string;
  image: string;
  fssaiLicense: string;
  specialties: string;
  isApproved: boolean;
  rating: number;
  totalReviews: number;
  createdAt: string;
}

export interface MealReview {
  reviewId: string;
  authorName: string;
  rating: number;
  date: string;
  comment: string;
  isSample?: boolean;
}

export interface Meal {
  mealId: string;
  chefId: string;
  chefName: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: 'Tiffin' | 'Thali' | 'Snacks' | 'Desserts' | 'Sweets' | 'Healthy' | 'Breakfast';
  cuisine?: 'North Indian' | 'South Indian' | 'Maharashtrian' | 'Pan-Indian';
  dietaryType: 'Veg' | 'Non-Veg' | 'Jain' | 'Vegan';
  image: string;
  rating: number;
  reviewsCount: number;
  isAvailable: boolean;
  prepTime?: string;
  deliveryTime: string;
  ingredients?: string[];
  sampleReviews?: MealReview[];
  isSample?: boolean;
  createdAt: string;
}

export interface CartItem {
  meal: Meal;
  quantity: number;
  subscriptionType?: 'One-Time' | 'Daily (1 Day)' | 'Weekly (6 Days)' | 'Monthly (26 Days)';
}

export interface Order {
  orderId: string;
  customerId: string;
  customerName: string;
  chefId: string;
  chefName: string;
  items: CartItem[];
  totalAmount: number;
  status: 'Placed' | 'Preparing' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  deliveryAddress: string;
  phone: string;
  deliverySlot: string;
  paymentMethod: string;
  createdAt: string;
}

export interface Subscription {
  subId: string;
  customerId: string;
  customerName: string;
  mealId?: string;
  mealTitle: string;
  chefName: string;
  planType: 'Daily (1 Day)' | 'Weekly (6 Days)' | 'Monthly (26 Days)';
  price?: number;
  status: 'Active' | 'Paused' | 'Cancelled';
  startDate: string;
  endDate: string;
  deliveryTime: string;
  createdAt?: string;
}

export interface Complaint {
  complaintId: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  subject: string;
  message: string;
  status: 'Open' | 'Resolved';
  createdAt: string;
}
