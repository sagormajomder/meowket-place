import Image from 'next/image';
import Link from 'next/link';
import AddToWishlist from './AddToWishlist';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';



interface ProductCardProps {
  product: {
    _id: string;
    productName: string;
    photoUrl: string;
    shortDesc: string;
    productPrice: number;
  };
  isWishlisted?: boolean;
  enableRefresh?: boolean;
}

export default function ProductCard({
  product,
  isWishlisted = false,
  enableRefresh = false,
}: ProductCardProps) {
  const { _id, productName, photoUrl, shortDesc, productPrice } = product;

  return (
    <Card className='overflow-hidden group relative flex flex-col justify-between border border-border shadow-sm hover:shadow-md transition duration-200 rounded-xl bg-card text-card-foreground'>
      <div>
        {/* Image Container */}
        <div className='relative overflow-hidden aspect-video bg-muted/30'>
          <Image
            src={photoUrl}
            alt={productName}
            fill
            sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
            className='object-cover group-hover:scale-105 transition duration-300'
          />
          <div className='absolute top-2 right-2 z-10'>
            <AddToWishlist
              productId={_id}
              initialIsWishlisted={isWishlisted}
              enableRefresh={enableRefresh}
            />
          </div>
        </div>

        {/* Content */}
        <CardContent className='p-4 space-y-2'>
          <h3 className='font-semibold text-base line-clamp-1 group-hover:text-primary-dark transition-colors duration-200'>
            {productName}
          </h3>
          <p className='text-muted-foreground text-xs line-clamp-2 h-8'>
            {shortDesc}
          </p>
          <div className='text-primary-dark font-bold text-lg pt-1'>
            ৳ {productPrice}
          </div>
        </CardContent>
      </div>

      {/* Action */}
      <CardFooter className='p-4 pt-0'>
        <Link
          href={`/product-details/${_id}`}
          className={cn(
            buttonVariants({ variant: 'default' }),
            'w-full font-semibold rounded-lg bg-gradient-to-r from-grad-1 to-grad-2 text-white hover:opacity-90 transition-opacity border-none shadow-none flex items-center justify-center h-8'
          )}
        >
          View Details
        </Link>

      </CardFooter>
    </Card>
  );
}
