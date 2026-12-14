/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { Subscription } from '../types';

export const SUBSCRIPTIONS_COLLECTION = 'subscriptions';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function mapFirestoreSubscription(
  docId: string,
  data: Record<string, unknown>
): Subscription {
  return {
    subId: typeof data.subId === 'string' ? data.subId : docId,
    customerId: typeof data.customerId === 'string' ? data.customerId : '',
    customerName:
      typeof data.customerName === 'string' ? data.customerName : 'BachelorBite Customer',
    mealId: typeof data.mealId === 'string' ? data.mealId : undefined,
    mealTitle: typeof data.mealTitle === 'string' ? data.mealTitle : 'Homestyle Tiffin Plan',
    chefName: typeof data.chefName === 'string' ? data.chefName : 'Local Home Chef',
    planType:
      data.planType === 'Daily (1 Day)' ||
      data.planType === 'Weekly (6 Days)' ||
      data.planType === 'Monthly (26 Days)'
        ? data.planType
        : 'Monthly (26 Days)',
    price: typeof data.price === 'number' ? data.price : undefined,
    status:
      data.status === 'Active' || data.status === 'Paused' || data.status === 'Cancelled'
        ? data.status
        : 'Active',
    startDate:
      typeof data.startDate === 'string'
        ? data.startDate
        : new Date().toISOString().split('T')[0],
    endDate:
      typeof data.endDate === 'string'
        ? data.endDate
        : new Date().toISOString().split('T')[0],
    deliveryTime:
      typeof data.deliveryTime === 'string' ? data.deliveryTime : 'Lunch (12:30 PM)',
    createdAt: typeof data.createdAt === 'string' ? data.createdAt : new Date().toISOString(),
  };
}

export async function fetchUserSubscriptions(uid: string): Promise<Subscription[]> {
  if (!uid || !auth.currentUser) return [];
  try {
    const q = query(
      collection(db, SUBSCRIPTIONS_COLLECTION),
      where('customerId', '==', uid),
      limit(50)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs
      .map((docSnap) =>
        mapFirestoreSubscription(docSnap.id, docSnap.data() as Record<string, unknown>)
      )
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, SUBSCRIPTIONS_COLLECTION);
  }
}

export async function saveSubscriptionToFirestore(sub: Subscription): Promise<void> {
  if (!auth.currentUser) return;
  const path = `${SUBSCRIPTIONS_COLLECTION}/${sub.subId}`;
  try {
    const payload = {
      subId: sub.subId.slice(0, 128),
      customerId: sub.customerId.slice(0, 128),
      customerName: sub.customerName.slice(0, 100),
      mealId: (sub.mealId || '').slice(0, 128),
      mealTitle: sub.mealTitle.slice(0, 200),
      chefName: sub.chefName.slice(0, 100),
      planType: sub.planType,
      price: typeof sub.price === 'number' ? sub.price : 0,
      status: sub.status,
      startDate: sub.startDate.slice(0, 30),
      endDate: sub.endDate.slice(0, 30),
      deliveryTime: sub.deliveryTime.slice(0, 60),
      createdAt: sub.createdAt || new Date().toISOString(),
    };
    await setDoc(doc(db, SUBSCRIPTIONS_COLLECTION, sub.subId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateSubscriptionStatusInFirestore(
  subId: string,
  status: Subscription['status']
): Promise<void> {
  if (!auth.currentUser) return;
  const path = `${SUBSCRIPTIONS_COLLECTION}/${subId}`;
  try {
    await updateDoc(doc(db, SUBSCRIPTIONS_COLLECTION, subId), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
