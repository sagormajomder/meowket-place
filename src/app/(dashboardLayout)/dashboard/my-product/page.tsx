import Container from '@/components/Container';
import DeleteProduct from '@/components/DeleteProduct';
import SectionTitle from '@/components/SectionTitle';
import Image from 'next/image';
import Link from 'next/link';
import { getMyProducts } from '@/actions/product';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Eye } from 'lucide-react';
import { cn } from '@/lib/utils';


export default async function MyProduct() {
  let data: any[] = [];
  try {
    const result = await getMyProducts();
    data = result.success ? (result.data || []) : [];
  } catch (error) {
    console.error('Error fetching my products:', error);
  }

  return (
    <section className='h-full py-6'>
      <Container>
        <SectionTitle
          title='My Added Products'
          desc='Your dashboard for pet food & product care'
        />
        {data.length === 0 ? (
          <div className='text-center py-16 bg-muted/20 border border-dashed rounded-xl max-w-4xl mx-auto'>
            <h2 className='text-lg font-semibold mb-2'>You haven&apos;t added any products yet 🥲</h2>
            <Link
              href='/dashboard/add-product'
              className={cn(buttonVariants({ variant: 'default' }), 'mt-2')}
            >
              Add a Product
            </Link>

          </div>
        ) : (
          <Card className='max-w-5xl mx-auto overflow-hidden border border-border shadow-sm'>
            <CardContent className='p-0'>
              <div className='overflow-x-auto'>
                <table className='w-full text-sm text-left border-collapse'>
                  <thead>
                    <tr className='bg-muted/50 border-b border-border text-muted-foreground font-semibold'>
                      <th className='p-4 w-16 text-center'>SL</th>
                      <th className='p-4'>Product Name</th>
                      <th className='p-4 w-24'>Image</th>
                      <th className='p-4 max-w-xs'>Description</th>
                      <th className='p-4 w-32'>Price</th>
                      <th className='p-4 w-48 text-right'>Actions</th>
                    </tr>
                  </thead>
                  <tbody className='divide-y divide-border/65'>
                    {data.map((d, i) => (
                      <tr key={d._id} className='hover:bg-muted/20 transition-colors'>
                        <td className='p-4 font-medium text-center'>{i + 1}</td>
                        <td className='p-4 font-semibold text-foreground'>{d.productName}</td>
                        <td className='p-4'>
                          <div className='relative h-12 w-12 rounded-lg overflow-hidden border bg-muted/40'>
                            <Image
                              src={d.photoUrl}
                              alt={d.productName}
                              fill
                              className='object-cover'
                            />
                          </div>
                        </td>
                        <td className='p-4 text-muted-foreground line-clamp-2 max-w-xs pt-7'>{d.shortDesc}</td>
                        <td className='p-4 font-bold text-foreground'>৳ {d.productPrice}</td>
                        <td className='p-4 text-right'>
                          <div className='flex items-center justify-end gap-2'>
                            <Link
                              href={`/product-details/${d._id}`}
                              className={cn(
                                buttonVariants({ size: 'sm', variant: 'outline' }),
                                'gap-1.5 cursor-pointer'
                              )}
                            >
                              <Eye className='h-4 w-4' />
                              <span>View</span>
                            </Link>

                            <DeleteProduct productId={d._id} />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </Container>
    </section>
  );
}
