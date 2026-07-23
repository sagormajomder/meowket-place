import { stripe } from '@/lib/stripe';
import { auth, currentUser } from '@clerk/nextjs/server';
import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { getProductById } from '@/lib/db/products';

export async function POST(req: Request) {
  try {
    const paymentInfo = await req.json();
    const headersList = await headers();
    const origin = headersList.get('origin') || '';

    const { userId } = await auth();
    const user = await currentUser();

    if (!userId || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (!paymentInfo.productId) {
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
    }

    const product = await getProductById(paymentInfo.productId);
    
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const quantity = Math.max(1, parseInt(paymentInfo.quantity, 10) || 1);
    const amount = Math.round(product.productPrice * 100);
    const totalAmount = amount * quantity;

    if (totalAmount < 6000) {
      return NextResponse.json(
        { error: 'Minimum order amount is ৳60' },
        { status: 400 }
      );
    }

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: 'bdt',
            unit_amount: amount,
            product_data: {
              name: `Please pay for ${product.productName}`,
            },
          },
          quantity: quantity,
        },
      ],
      mode: 'payment',
      customer_email: user.primaryEmailAddress?.emailAddress || '',
      metadata: {
        quantity: quantity.toString(),
        productId: paymentInfo.productId,
        productName: product.productName,
        userId: userId,
        trackingId: paymentInfo.trackingId || '',
      },
      success_url: `${origin}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/payment-cancelled`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error('Checkout Session Error:', error);
    return NextResponse.json(
      { error: 'Something went wrong during checkout' },
      { status: 500 }
    );
  }
}
