import Container from '@/components/Container';
import ProductCard from '@/components/ProductCard';
import SectionTitle from '@/components/SectionTitle';
import ProductFilterBar from '@/components/ProductFilterBar';
import { getAllProducts } from '@/actions/product';
import { getWishlistProducts } from '@/actions/wishlist';
import { auth } from '@clerk/nextjs/server';

interface ProductsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Products({ searchParams }: ProductsPageProps) {
  const resolvedParams = await searchParams;
  const q = typeof resolvedParams.q === 'string' ? resolvedParams.q : '';
  const sort = typeof resolvedParams.sort === 'string' ? resolvedParams.sort : 'default';
  
  const result = await getAllProducts();
  let products: any[] = result.success ? (result.data || []) : [];
  
  if (q) {
     products = products.filter(p => p.productName.toLowerCase().includes(q.toLowerCase()));
  }
  
  if (sort === 'high') {
     products.sort((a, b) => b.productPrice - a.productPrice);
  } else if (sort === 'low') {
     products.sort((a, b) => a.productPrice - b.productPrice);
  }

  const { userId } = await auth();
  let wishlistIds: string[] = [];
  if (userId) {
     const wishlistData = await getWishlistProducts();
     if (Array.isArray(wishlistData)) {
       wishlistIds = wishlistData.map((p: any) => p._id.toString());
     }
  }

  return (
    <section className='py-10 h-full min-h-[60vh]'>
      <Container>
         <SectionTitle title='All Products' desc='Shop every product for happy, healthy pets' />
         <ProductFilterBar currentQ={q} currentSort={sort} />
         
         {products.length === 0 ? (
           <div className='text-center py-20 bg-muted/20 border border-dashed rounded-xl max-w-4xl mx-auto'>
             <p className='text-muted-foreground font-medium'>No products found matching your criteria.</p>
           </div>
         ) : (
           <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto'>
             {products.map(product => (
               <ProductCard
                 key={product._id}
                 product={product}
                 isWishlisted={wishlistIds.includes(product._id)}
               />
             ))}
           </div>
         )}
      </Container>
    </section>
  );
}
