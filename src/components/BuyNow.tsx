'use client';

import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { Plus, Minus, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BuyNowProps {
  productId: string;
  productName: string;
  price: number;
}

export default function BuyNow({ productId, productName, price }: BuyNowProps) {
  const [quantity, setQuantity] = useState(1);
  const [isPending, setIsPending] = useState(false);
  const { user, isSignedIn } = useUser();
  const router = useRouter();

  async function handlePayment() {
    if (!isSignedIn) {
      toast.error('Please login to buy products');
      router.push('/login');
      return;
    }

    setIsPending(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/checkout_sessions`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            quantity,
            productId,
          }),
        },
      );

      const result = await res.json();
      const { url, error = '' } = result;

      if (error) {
        toast.error(error);
      } else if (url) {
        window.location.href = url;
      } else {
        toast.error('Failed to create checkout session');
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || 'Something went wrong');
    } finally {
      setIsPending(false);
    }
  }

  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between p-3 bg-muted/40 rounded-lg'>
        <span className='text-sm text-muted-foreground font-medium'>Total Price</span>
        <span className='text-xl font-bold text-primary-dark'>
          ৳ {(price * quantity).toLocaleString()}
        </span>
      </div>

      <div className='flex gap-4 items-center'>
        <span className='text-sm font-medium text-muted-foreground'>Quantity:</span>
        <div className='flex items-center border border-border rounded-lg bg-card overflow-hidden'>
          <Button
            variant='ghost'
            size='icon'
            className='h-8 w-8 rounded-none'
            onClick={() => {
              if (quantity > 1) setQuantity(prev => prev - 1);
            }}
            disabled={quantity <= 1 || isPending}
          >
            <Minus className='h-3.5 w-3.5' />
          </Button>
          <span className='w-10 text-center font-semibold text-sm'>{quantity}</span>
          <Button
            variant='ghost'
            size='icon'
            className='h-8 w-8 rounded-none'
            onClick={() => setQuantity(prev => prev + 1)}
            disabled={isPending}
          >
            <Plus className='h-3.5 w-3.5' />
          </Button>
        </div>
      </div>

      <Button
        onClick={handlePayment}
        disabled={isPending}
        className='w-full py-6 font-semibold text-base rounded-xl shadow-md bg-gradient-to-r from-grad-1 to-grad-2 text-white hover:opacity-90 transition-opacity border-none'
      >
        <CreditCard className='mr-2 h-5 w-5' />
        {isPending ? 'Processing...' : 'Buy Now'}
      </Button>
    </div>
  );
}
