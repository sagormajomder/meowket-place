'use server';
import * as db from '@/lib/db/orders';
import { stripe } from '@/lib/stripe';
import { auth, currentUser } from '@clerk/nextjs/server';

export async function getMyOrders() {
  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: 'Unauthorized' };
  }

  const user = await currentUser();
  if (!user || !user.primaryEmailAddress?.emailAddress) {
    return { success: false, error: 'User not found' };
  }

  try {
    const data = await db.getOrdersByEmail(user.primaryEmailAddress.emailAddress);
    return { success: true, data };
  } catch (error) {
    console.error('Error fetching orders:', error);
    return { success: false, error: 'Failed to fetch orders' };
  }
}

export async function verifyPaymentSession(sessionId: string) {
  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: 'Unauthorized' };
  }

  if (!sessionId) {
    return { success: false, error: 'Session ID is required' };
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const transactionId = session.payment_intent as string;

    if (!transactionId) {
      return { success: false, error: 'Invalid session' };
    }

    // Check if order already exists
    const isPaymentExist = await db.findOrderByTransactionId(transactionId);
    if (isPaymentExist) {
      return { success: true, transactionId };
    }

    if (session.payment_status === 'paid') {
      const paymentData = {
        amount: (session.amount_total || 0) / 100,
        currency: session.currency || 'bdt',
        customer_email: session.customer_email || '',
        transactionId,
        productName: session.metadata?.productName || '',
        quantity: parseInt(session.metadata?.quantity || '1', 10),
        paymentStatus: session.payment_status,
        paidAt: new Date(),
      };

      await db.createOrder(paymentData);
      return { success: true, transactionId };
    }

    return { success: false, error: 'Payment was not completed' };
  } catch (error: any) {
    console.error('Error verifying payment session:', error);
    return { success: false, error: error.message || 'Verification error' };
  }
}
