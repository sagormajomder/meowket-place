import { getOrderCollection } from './index';

export interface Order {
  _id?: string;
  amount: number;
  currency: string;
  customer_email: string;
  transactionId: string;
  productName: string;
  quantity: number;
  paymentStatus: string;
  paidAt: Date;
}

export async function createOrder(order: Order) {
  const collection = await getOrderCollection();
  const result = await collection.insertOne(order as any);
  return { acknowledged: result.acknowledged, insertedId: result.insertedId.toString() };
}


export async function getOrdersByEmail(email: string) {
  if (!email) return [];
  const collection = await getOrderCollection();
  const orders = await collection
    .find({ customer_email: email })
    .sort({ paidAt: -1 })
    .toArray();
  return orders.map(o => ({ ...o, _id: o._id.toString() }));
}

export async function findOrderByTransactionId(transactionId: string) {
  if (!transactionId) return null;
  const collection = await getOrderCollection();
  const order = await collection.findOne({ transactionId });
  if (!order) return null;
  return { ...order, _id: order._id.toString() };
}
