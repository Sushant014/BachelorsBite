/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { collection, getDocs, limit, query } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Meal } from '../types';
import { SAMPLE_MEALS } from '../data/sampleMeals';

export const MEALS_COLLECTION = 'meals';

/**
 * Normalizes a Firestore document into the strongly typed Meal model.
 */
export function mapFirestoreMeal(docId: string, data: Record<string, unknown>): Meal {
  return {
    mealId: typeof data.mealId === 'string' ? data.mealId : docId,
    chefId: typeof data.chefId === 'string' ? data.chefId : 'chef_1',
    chefName: typeof data.chefName === 'string' ? data.chefName : 'Local Home Chef',
    title: typeof data.title === 'string' ? data.title : 'Homemade Meal',
    description: typeof data.description === 'string' ? data.description : '',
    price: typeof data.price === 'number' ? data.price : 100,
    originalPrice: typeof data.originalPrice === 'number' ? data.originalPrice : undefined,
    category: (typeof data.category === 'string' ? data.category : 'Tiffin') as Meal['category'],
    cuisine: (typeof data.cuisine === 'string' ? data.cuisine : 'North Indian') as Meal['cuisine'],
    dietaryType: (typeof data.dietaryType === 'string' ? data.dietaryType : 'Veg') as Meal['dietaryType'],
    image:
      typeof data.image === 'string' && data.image.length > 0
        ? data.image
        : '/src/assets/images/meal_deluxe_thali_1797278646462.jpg',
    rating: typeof data.rating === 'number' ? data.rating : 4.8,
    reviewsCount: typeof data.reviewsCount === 'number' ? data.reviewsCount : 1,
    isAvailable: typeof data.isAvailable === 'boolean' ? data.isAvailable : true,
    prepTime: typeof data.prepTime === 'string' ? data.prepTime : '25 mins',
    deliveryTime: typeof data.deliveryTime === 'string' ? data.deliveryTime : '30–40 mins',
    ingredients: Array.isArray(data.ingredients)
      ? data.ingredients.filter((i): i is string => typeof i === 'string')
      : [],
    isSample: Boolean(data.isSample),
    createdAt: typeof data.createdAt === 'string' ? data.createdAt : new Date().toISOString(),
  };
}

/**
 * Fetches meals from Firestore `/meals` collection (bounded by limit) and gracefully falls back
 * to structured SAMPLE_MEALS when the Firestore catalog has not been populated yet.
 */
export async function fetchMealsCatalog(): Promise<{
  meals: Meal[];
  source: 'firestore' | 'sample';
}> {
  try {
    const mealsQuery = query(collection(db, MEALS_COLLECTION), limit(50));
    const snapshot = await getDocs(mealsQuery);
    if (!snapshot.empty) {
      const firestoreMeals = snapshot.docs.map((docSnap) =>
        mapFirestoreMeal(docSnap.id, docSnap.data() as Record<string, unknown>)
      );
      return { meals: firestoreMeals, source: 'firestore' };
    }
    return { meals: SAMPLE_MEALS, source: 'sample' };
  } catch (error) {
    console.warn('Firestore meals lookup fell back to sample development catalog:', error);
    return { meals: SAMPLE_MEALS, source: 'sample' };
  }
}
