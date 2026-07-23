import { GrDeliver } from 'react-icons/gr';
import { IoMdCall } from 'react-icons/io';
import { RiDiscountPercentLine } from 'react-icons/ri';
import Container from '../Container';
import SectionTitle from '../SectionTitle';
import { Card, CardContent } from '@/components/ui/card';

export default function WhyChooseUs() {
  return (
    <section className='py-6'>
      <Container>
        <SectionTitle title='Why Choose Us' desc='Where love meets expertise' />
        <div className='grid grid-cols-1 min-[30rem]:grid-cols-2 min-[50rem]:grid-cols-4 lg:gap-6 gap-6 min-[50rem]:gap-4'>
          {/* Box 1 */}
          <Card className='bg-primary/10 border-none shadow-sm hover:shadow-md transition-shadow'>
            <CardContent className='pt-6 flex flex-col items-center justify-center gap-3'>
              <div className='sm:w-20 sm:h-20 w-16 h-16 bg-background rounded-full flex items-center justify-center shadow-sm'>
                <GrDeliver className='sm:text-4xl text-3xl text-primary' />
              </div>
              <div className='text-center'>
                <h3 className='font-bold text-lg mb-1'>Fast Delivery</h3>
                <p className='text-sm text-muted-foreground'>Delivered within 24–48 hours</p>
              </div>
            </CardContent>
          </Card>
          {/* Box 2 */}
          <Card className='bg-green-500/10 dark:bg-green-500/20 border-none shadow-sm hover:shadow-md transition-shadow'>
            <CardContent className='pt-6 flex flex-col items-center justify-center gap-3'>
              <div className='sm:w-20 sm:h-20 w-16 h-16 bg-background rounded-full flex items-center justify-center shadow-sm'>
                <RiDiscountPercentLine className='sm:text-4xl text-3xl text-green-600 dark:text-green-400' />
              </div>
              <div className='text-center'>
                <h3 className='font-bold text-lg mb-1'>Best Prices</h3>
                <p className='text-sm text-muted-foreground'>Affordable & exclusive deals</p>
              </div>
            </CardContent>
          </Card>
          {/* Box 3 */}
          <Card className='bg-blue-500/10 dark:bg-blue-500/20 border-none shadow-sm hover:shadow-md transition-shadow'>
            <CardContent className='pt-6 flex flex-col items-center justify-center gap-3'>
              <div className='sm:w-20 sm:h-20 w-16 h-16 bg-background rounded-full flex items-center justify-center shadow-sm'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  fill='none'
                  viewBox='0 0 24 24'
                  strokeWidth={1.5}
                  stroke='currentColor'
                  className='sm:size-10 size-8 text-blue-600 dark:text-blue-400'>
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z'
                  />
                </svg>
              </div>
              <div className='text-center'>
                <h3 className='font-bold text-lg mb-1'>Secure Payments</h3>
                <p className='text-sm text-muted-foreground'>100% safe transactions</p>
              </div>
            </CardContent>
          </Card>
          {/* Box 4 */}
          <Card className='bg-rose-500/10 dark:bg-rose-500/20 border-none shadow-sm hover:shadow-md transition-shadow'>
            <CardContent className='pt-6 flex flex-col items-center justify-center gap-3'>
              <div className='sm:w-20 sm:h-20 w-16 h-16 bg-background rounded-full flex items-center justify-center shadow-sm'>
                <IoMdCall className='sm:text-4xl text-3xl text-rose-600 dark:text-rose-400' />
              </div>
              <div className='text-center'>
                <h3 className='font-bold text-lg mb-1'>24/7 Support</h3>
                <p className='text-sm text-muted-foreground'>We are always here to help</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </Container>
    </section>
  );
}
