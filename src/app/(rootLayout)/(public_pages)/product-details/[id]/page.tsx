import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, User, Mail } from 'lucide-react';
import AddToWishlist from '@/components/AddToWishlist';
import BuyNow from '@/components/BuyNow';
import Container from '@/components/Container';
import { getProductById } from '@/actions/product';
import { checkIsWishlisted } from '@/actions/wishlist';
import { auth } from '@clerk/nextjs/server';
import { Button, buttonVariants } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';


interface ProductDetailsProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailsPage({ params }: ProductDetailsProps) {
  const { id } = await params;
  const productResult = await getProductById(id);
  const product = productResult.success ? productResult.data : null;

  if (!product) {
    notFound();
  }

  // Check wishlist status
  const { userId } = await auth();
  const isWishlisted = await checkIsWishlisted(id);

  const {
    productName,
    shortDesc,
    fullDesc,
    productPrice,
    photoUrl,
    userName,
    userEmail,
    userPhoto,
    createdAt,
  } = product;

  const formatDate = (dateString: any) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <section className='py-10 h-full text-foreground'>
      <Container>
        <div className='max-w-5xl mx-auto'>
          {/* Back Button */}
          <Link
            href='/products'
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'mb-8 rounded-lg group gap-2 inline-flex items-center'
            )}
          >
            <ArrowLeft className='h-4 w-4 group-hover:-translate-x-1 transition-transform' />
            <span>Back to Products</span>
          </Link>


          {/* Main Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-10 bg-card border border-border shadow-sm rounded-2xl p-6 md:p-8'>
            {/* Left - Image */}
            <div className='relative rounded-xl overflow-hidden aspect-square bg-muted/30 border border-border/40'>
              <Image
                src={photoUrl}
                alt={productName}
                fill
                priority
                sizes='(max-width: 768px) 100vw, 50vw'
                className='object-cover'
              />

              <div className='absolute top-4 right-4 z-10'>
                <AddToWishlist
                  productId={id}
                  initialIsWishlisted={isWishlisted}
                />
              </div>
            </div>

            {/* Right - Info */}
            <div className='flex flex-col justify-between space-y-6'>
              <div className='space-y-4'>
                <h1 className='text-3xl font-extrabold tracking-tight'>{productName}</h1>
                
                <div className='text-2xl font-bold text-primary-dark'>
                  ৳ {productPrice.toLocaleString()}
                </div>

                <div className='space-y-2'>
                  <h2 className='text-sm font-semibold uppercase tracking-wider text-muted-foreground'>Short Description</h2>
                  <p className='text-muted-foreground text-sm leading-relaxed'>{shortDesc}</p>
                </div>
              </div>

              <Separator />

              {/* Seller Info */}
              <div className='space-y-3'>
                <h2 className='text-sm font-semibold uppercase tracking-wider text-muted-foreground'>Seller Details</h2>
                <div className='flex items-center space-x-4 p-3 bg-muted/40 rounded-xl'>
                  <div className='relative w-12 h-12 rounded-full overflow-hidden border border-border/80'>
                    <Image
                      src={userPhoto}
                      alt={userName}
                      fill
                      className='object-cover'
                    />
                  </div>
                  <div className='text-xs space-y-0.5'>
                    <div className='font-semibold text-sm flex items-center gap-1.5'>
                      <User className='h-3.5 w-3.5 text-muted-foreground' />
                      {userName}
                    </div>
                    <div className='text-muted-foreground flex items-center gap-1.5'>
                      <Mail className='h-3.5 w-3.5' />
                      {userEmail}
                    </div>
                    <div className='text-muted-foreground flex items-center gap-1.5'>
                      <Calendar className='h-3.5 w-3.5' />
                      Published: {formatDate(createdAt)}
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Buy Option */}
              <BuyNow productId={id} price={productPrice} productName={productName} />
            </div>
          </div>

          <Separator className='my-10' />

          {/* Full Description */}
          <div className='bg-card border border-border shadow-sm rounded-2xl p-6 md:p-8 space-y-4'>
            <h2 className='text-xl font-bold tracking-tight'>Product Details & Description</h2>
            <p className='text-muted-foreground text-sm leading-relaxed whitespace-pre-line'>{fullDesc}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
