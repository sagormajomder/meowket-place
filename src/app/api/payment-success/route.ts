import { findOrderByTransactionId, createOrder } from '@/lib/db/orders';
import { stripe } from '@/lib/stripe';
import { auth, currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    const user = await currentUser();

    if (!userId || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { session_id } = await req.json();
    const session = await stripe.checkout.sessions.retrieve(session_id);
    const transactionId = session.payment_intent as string;

    if (session.metadata?.userId !== userId && session.customer_email !== user.primaryEmailAddress?.emailAddress) {
       return NextResponse.json({ error: 'Forbidden: Session does not belong to you' }, { status: 403 });
    }

    // Check if order already exists
    const isPaymentExist = await findOrderByTransactionId(transactionId);

    if (isPaymentExist) {
      return NextResponse.json({
        success: false,
        message: 'Payment already exists',
        transactionId,
      });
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

      await createOrder(paymentData);

      return NextResponse.json({
        success: true,
        transactionId,
      });
    }

    return NextResponse.json({ success: false, message: 'Some error occurred' });
  } catch (error: any) {
    console.error('Payment Success Error:', error);
    return NextResponse.json(
      { error: 'Something went wrong processing payment' },
      { status: 500 }
    );
  }
}
