import ProductCard from '../ProductCard';
import SectionTitle from '../SectionTitle';
import Container from '../Container';
import { getLatestProducts } from '@/actions/product';
import { getWishlistProducts } from '@/actions/wishlist';

export default async function LatestProducts() {
  let products: any[] = [];
  let wishlistIds: string[] = [];

  try {
    const [fetchedResult, wishlistResult]: any = await Promise.all([
      getLatestProducts(6),
      getWishlistProducts(),
    ]);

    products = fetchedResult.success ? (fetchedResult.data || []) : [];
    if (Array.isArray(wishlistResult)) {
      wishlistIds = wishlistResult.map((p: any) => p._id.toString());
    } else if (wishlistResult && wishlistResult.success) {
      // In case we standardized wishlist action later
      wishlistIds = wishlistResult.data.map((p: any) => p._id.toString());
    }
  } catch (error) {
    console.error('Error in LatestProducts:', error);
  }

  return (
    <div className='py-10'>
      <Container>
        <SectionTitle
          title='Latest Products'
          desc='Shop our newest items for happy and healthy pets'
        />
        {products.length === 0 ? (
          <p className='text-center text-muted-foreground font-medium py-10'>No products found.</p>
        ) : (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto'>
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                isWishlisted={wishlistIds.includes(product._id)}
              />
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
