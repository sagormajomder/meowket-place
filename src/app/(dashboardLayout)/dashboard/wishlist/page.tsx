import Container from '@/components/Container';
import ProductCard from '@/components/ProductCard';
import SectionTitle from '@/components/SectionTitle';
import { getWishlistProducts } from '@/actions/wishlist';
import { auth } from '@clerk/nextjs/server';
import { HeartCrack } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';


export default async function WishlistPage() {
  const { userId } = await auth();

  if (!userId) {
    return (
      <section className='py-10'>
        <Container>
          <div className='text-center py-12 text-destructive font-medium border border-destructive/20 bg-destructive/5 rounded-xl max-w-xl mx-auto'>
            Please login to view your wishlist.
          </div>
        </Container>
      </section>
    );
  }

  let products: any[] = [];
  try {
    const result: any = await getWishlistProducts();
    if (Array.isArray(result)) {
      products = result;
    } else if (result && result.success) {
      products = result.data || [];
    }

  } catch (error) {
    console.error('Error fetching wishlist products:', error);
  }

  return (
    <section className='py-6'>
      <Container>
        <SectionTitle title='My Wishlist' desc='Your saved products' />
        {products.length === 0 ? (
          <div className='text-center py-16 bg-muted/20 border border-dashed rounded-xl max-w-4xl mx-auto flex flex-col items-center justify-center gap-3'>
            <HeartCrack className='h-10 w-10 text-muted-foreground' />
            <p className='text-muted-foreground font-medium'>Your wishlist is empty.</p>
            <Link
              href='/products'
              className={cn(buttonVariants({ variant: 'default' }), 'mt-1')}
            >
              Go Shop
            </Link>

          </div>
        ) : (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto'>
            {products.map(product => (
              <ProductCard
                key={product._id}
                product={product}
                isWishlisted={true}
                enableRefresh={true}
              />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
