'use server';

import { auth, currentUser } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';
import * as db from '@/lib/db/products';
import { addProductSchema } from '@/lib/validations/product';

export async function getAllProducts() {
  try {
    const data = await db.getAllProducts();
    return { success: true, data };
  } catch (error) {
    return { success: false, error: 'Failed to fetch all products' };
  }
}

export async function getLatestProducts(limit = 6) {
  try {
    const data = await db.getLatestProducts(limit);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: 'Failed to fetch latest products' };
  }
}

export async function getProductById(id: string) {
  try {
    const data = await db.getProductById(id);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: 'Failed to fetch product' };
  }
}

export async function getMyProducts() {
  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: 'Unauthorized' };
  }

  const user = await currentUser();
  if (!user || !user.primaryEmailAddress?.emailAddress) {
    return { success: false, error: 'User not found' };
  }

  try {
    const data = await db.getProductsByEmail(user.primaryEmailAddress.emailAddress);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: 'Failed to fetch your products' };
  }
}

export async function addProduct(data: {
  productName: string;
  shortDesc: string;
  fullDesc: string;
  productPrice: number;
  photoUrl: string;
}) {
  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: 'Unauthorized' };
  }

  const user = await currentUser();
  if (!user) {
    return { success: false, error: 'User not found' };
  }

  // Server-side Zod validation (excluding the photo FileList since we already have photoUrl)
  // Let's validate the fields without 'photo'
  const validationResult = addProductSchema.omit({ photo: true }).safeParse(data);
  if (!validationResult.success) {
    return { 
      success: false, 
      error: validationResult.error.issues.map(i => i.message).join(', ') 
    };
  }

  const newProduct = {
    productName: data.productName,
    shortDesc: data.shortDesc,
    fullDesc: data.fullDesc,
    productPrice: Number(data.productPrice),
    photoUrl: data.photoUrl,
    userName: user.fullName || user.firstName || '',
    userEmail: user.primaryEmailAddress?.emailAddress || '',
    userPhoto: user.imageUrl || 'https://i.ibb.co.com/fzYGmQj8/avatar-placeholder.gif',
    createdAt: new Date(),
  };

  try {
    const result = await db.createProduct(newProduct);
    if (result.acknowledged) {
      revalidatePath('/');
      revalidatePath('/products');
      revalidatePath('/dashboard/my-product');
      return { success: true, id: result.insertedId };
    }
    return { success: false, error: 'Failed to insert product' };
  } catch (error: any) {
    return { success: false, error: error.message || 'Something went wrong' };
  }
}

export async function deleteProduct(id: string) {
  const { userId } = await auth();
  const user = await currentUser();

  if (!userId || !user) {
    return { success: false, error: 'Unauthorized' };
  }

  try {
    const product = await db.getProductById(id);
    if (!product) {
      return { success: false, error: 'Product not found' };
    }

    if (product.userEmail !== user.primaryEmailAddress?.emailAddress) {
       return { success: false, error: 'Forbidden: You do not own this product' };
    }

    const result = await db.deleteProduct(id);
    if (result.acknowledged && result.deletedCount > 0) {
      revalidatePath('/dashboard/my-product');
      revalidatePath('/products');
      revalidatePath('/');
      return { success: true };
    }
    return { success: false, error: 'Failed to delete product' };
  } catch (error: any) {
    console.error('Delete Product Error:', error);
    return { success: false, error: 'Something went wrong during deletion' };
  }
}
