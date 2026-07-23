import Container from '@/components/Container';
import Link from 'next/link';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { verifyPaymentSession } from '@/actions/order';
import { cn } from '@/lib/utils';

interface PaymentSuccessPageProps {
  searchParams: Promise<{ session_id: string }>;
}

export default async function PaymentSuccessPage({ searchParams }: PaymentSuccessPageProps) {
  const { session_id } = await searchParams;

  const result = await verifyPaymentSession(session_id);
  const { success, transactionId, error } = result;

  return (
    <section className='h-full py-16 flex items-center justify-center min-h-[60vh]'>
      <Container>
        <div className='max-w-md mx-auto text-center space-y-6 p-8 bg-card border border-border rounded-2xl shadow-sm'>
          {!success ? (
            <div className='space-y-4'>
              <div className='flex justify-center'>
                <AlertCircle className='h-16 w-16 text-destructive animate-bounce' />
              </div>
              <h2 className='text-2xl font-bold tracking-tight text-destructive'>Payment Verification Failed</h2>
              <p className='text-sm text-muted-foreground'>
                {error || 'Some error occurred during payment verification. Please contact support.'}
              </p>
              <Link
                href='/'
                className={cn(
                  buttonVariants({ variant: 'outline' }),
                  'w-full rounded-xl mt-4 flex items-center justify-center h-12'
                )}
              >
                Back to Homepage
              </Link>
            </div>
          ) : (
            <div className='space-y-4'>
              <div className='flex justify-center'>
                <CheckCircle2 className='h-16 w-16 text-green-500 animate-pulse' />
              </div>
              <h2 className='text-3xl font-extrabold tracking-tight text-foreground'>Payment Successful</h2>
              <p className='text-sm text-muted-foreground leading-relaxed'>
                Thank you for your purchase! Your order has been placed successfully.
              </p>
              
              <div className='p-3 bg-muted/50 rounded-xl font-mono text-xs text-muted-foreground border border-border/40 select-all'>
                Transaction ID: {transactionId}
              </div>

              <div className='flex flex-col gap-2 pt-4'>
                <Link
                  href='/dashboard/my-orders'
                  className={cn(
                    buttonVariants({ variant: 'default' }),
                    'w-full rounded-xl py-6 font-semibold bg-gradient-to-r from-grad-1 to-grad-2 text-white border-none hover:opacity-90 transition-opacity flex items-center justify-center h-12'
                  )}
                >
                  View Order Details
                </Link>
                <Link
                  href='/'
                  className={cn(
                    buttonVariants({ variant: 'outline' }),
                    'w-full rounded-xl py-6 flex items-center justify-center h-12'
                  )}
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
