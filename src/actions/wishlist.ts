'use server';

import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';
import * as db from '@/lib/db/wishlist';

export async function toggleWishlist(productId: string) {
  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: 'Unauthorized. Please login to add to wishlist.' };
  }

  if (!productId) {
    return { success: false, error: 'Product ID is required.' };
  }

  try {
    const result = await db.toggleWishlistItem(userId, productId);
    
    // Revalidate paths that show wishlist state
    revalidatePath('/dashboard/wishlist');
    revalidatePath('/products');
    revalidatePath(`/product-details/${productId}`);
    
    return { success: true, isWishlisted: result.isWishlisted };
  } catch (error: any) {
    return { success: false, error: error.message || 'Something went wrong' };
  }
}

export async function getWishlistProducts() {
  const { userId } = await auth();
  if (!userId) {
    return [];
  }

  try {
    return await db.getWishlistProducts(userId);
  } catch (error) {
    console.error('Error fetching wishlist products:', error);
    return [];
  }
}

export async function checkIsWishlisted(productId: string) {
  const { userId } = await auth();
  if (!userId) return false;
  return await db.checkIsWishlisted(userId, productId);
}
