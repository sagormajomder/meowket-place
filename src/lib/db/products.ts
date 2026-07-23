import { ObjectId } from 'mongodb';
import { getProductCollection } from './index';

export interface Product {
  _id?: string | ObjectId;
  productName: string;
  shortDesc: string;
  fullDesc: string;
  productPrice: number;
  photoUrl: string;
  userName: string;
  userEmail: string;
  userPhoto: string;
  createdAt: Date;
}

export async function getAllProducts() {
  const collection = await getProductCollection();
  const products = await collection.find().toArray();
  return products.map(p => ({ ...p, _id: p._id.toString() }));
}

export async function getLatestProducts(limit = 6) {
  const collection = await getProductCollection();
  const latestProducts = await collection
    .find()
    .sort({ createdAt: 'desc' })
    .limit(limit)
    .toArray();
  return latestProducts.map(p => ({ ...p, _id: p._id.toString() }));
}

export async function getProductById(id: string) {
  if (!id) return null;
  const collection = await getProductCollection();
  try {
    const product = await collection.findOne({ _id: new ObjectId(id) });
    if (!product) return null;
    return { ...product, _id: product._id.toString() } as unknown as Product;
  } catch (error) {
    console.error('Error fetching product by ID:', error);
    return null;
  }
}


export async function getProductsByEmail(email: string) {
  if (!email) return [];
  const collection = await getProductCollection();
  const products = await collection.find({ userEmail: email }).toArray();
  return products.map(p => ({ ...p, _id: p._id.toString() }));
}

export async function createProduct(product: Omit<Product, '_id'>) {
  const collection = await getProductCollection();
  const result = await collection.insertOne(product);
  return { acknowledged: result.acknowledged, insertedId: result.insertedId.toString() };
}

export async function deleteProduct(id: string) {
  if (!id) return { acknowledged: false, deletedCount: 0 };
  const collection = await getProductCollection();
  try {
    const result = await collection.deleteOne({ _id: new ObjectId(id) });
    return result;
  } catch (error) {
    console.error('Error deleting product:', error);
    return { acknowledged: false, deletedCount: 0 };
  }
}
