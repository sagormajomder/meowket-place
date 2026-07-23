import Container from '@/components/Container';
import Link from 'next/link';
import { XCircle } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function PaymentCancelled() {
  return (
    <section className='h-full py-16 flex items-center justify-center min-h-[60vh]'>
      <Container>
        <div className='max-w-md mx-auto text-center space-y-6 p-8 bg-card border border-border rounded-2xl shadow-sm'>
          <div className='flex justify-center'>
            <XCircle className='h-16 w-16 text-destructive/80 animate-bounce' />
          </div>
          <h2 className='text-3xl font-extrabold tracking-tight text-foreground'>Payment Cancelled</h2>
          <p className='text-sm text-muted-foreground leading-relaxed'>
            Your payment checkout was cancelled. No charges were made to your card. Feel free to continue exploring our shop.
          </p>

          <div className='flex flex-col gap-2 pt-4'>
            <Link
              href='/products'
              className={cn(
                buttonVariants({ variant: 'default' }),
                'w-full rounded-xl py-6 font-semibold bg-gradient-to-r from-grad-1 to-grad-2 text-white border-none hover:opacity-90 transition-opacity flex items-center justify-center h-12'
              )}
            >
              Go back to Shop
            </Link>
            <Link
              href='/'
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'w-full rounded-xl py-6 flex items-center justify-center h-12'
              )}
            >
              Back to Homepage
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
