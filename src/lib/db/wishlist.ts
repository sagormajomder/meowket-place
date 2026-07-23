import { ObjectId } from 'mongodb';
import { getWishlistCollection, getProductCollection } from './index';

export async function toggleWishlistItem(userId: string, productId: string) {
  if (!userId || !productId) {
    throw new Error('UserId and ProductId are required');
  }
  const collection = await getWishlistCollection();
  const wishlist = await collection.findOne({ userId });

  let isWishlisted = false;

  if (wishlist && wishlist.products?.includes(productId)) {
    // Remove from wishlist
    await collection.updateOne(
      { userId },
      { $pull: { products: productId } } as any
    );
    isWishlisted = false;
  } else {
    // Add to wishlist
    await collection.updateOne(
      { userId },
      { 
        $addToSet: { products: productId }, 
        $setOnInsert: { userId } 
      } as any,
      { upsert: true }
    );
    isWishlisted = true;
  }

  return { isWishlisted };
}

export async function getWishlistProducts(userId: string) {
  if (!userId) return [];
  const collection = await getWishlistCollection();
  const wishlist = await collection.findOne({ userId });

  if (!wishlist || !wishlist.products || wishlist.products.length === 0) {
    return [];
  }

  const productIds = wishlist.products.map((id: string) => {
    try {
      return new ObjectId(id);
    } catch (e) {
      return id;
    }
  });

  const validObjectIds = productIds.filter((id: any) => id instanceof ObjectId);

  const productsCollection = await getProductCollection();
  const products = await productsCollection
    .find({ _id: { $in: validObjectIds } })
    .toArray();

  return products.map(p => ({ ...p, _id: p._id.toString() }));
}

export async function checkIsWishlisted(userId: string | null | undefined, productId: string) {
  if (!userId || !productId) return false;
  const collection = await getWishlistCollection();
  const wishlist = await collection.findOne({ userId });
  return wishlist?.products?.includes(productId) || false;
}
