import { getMyOrders } from '@/actions/order';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Receipt, Hash } from 'lucide-react';

export default async function MyOrdersPage() {
  const result = await getMyOrders();
  const data: any[] = result.success ? (result.data || []) : [];

  return (
    <section className='py-6 max-w-5xl mx-auto'>
      <h1 className='text-3xl font-extrabold tracking-tight mb-6 flex items-center gap-2'>
        <Receipt className='h-8 w-8 text-primary-dark' />
        <span>My Orders</span>
      </h1>

      {data.length === 0 ? (
        <div className='text-center py-16 bg-muted/20 border border-dashed rounded-xl'>
          <p className='text-muted-foreground font-medium'>You haven&apos;t placed any orders yet.</p>
        </div>
      ) : (
        <Card className='overflow-hidden border border-border shadow-sm'>
          <CardContent className='p-0'>
            <div className='overflow-x-auto'>
              <table className='w-full text-sm text-left border-collapse'>
                <thead>
                  <tr className='bg-muted/50 border-b border-border text-muted-foreground font-semibold'>
                    <th className='p-4 w-16 text-center'>SL</th>
                    <th className='p-4'>Product Name</th>
                    <th className='p-4 w-24 text-center'>Quantity</th>
                    <th className='p-4 w-32'>Total Amount</th>
                    <th className='p-4'>Transaction ID</th>
                    <th className='p-4 w-44'>Payment Date</th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-border/65'>
                  {data.map((payment, i) => (
                    <tr key={payment._id} className='hover:bg-muted/20 transition-colors'>
                      <td className='p-4 text-center font-medium'>{i + 1}</td>
                      <td className='p-4 font-semibold text-foreground'>{payment.productName}</td>
                      <td className='p-4 text-center font-medium'>{payment.quantity}</td>
                      <td className='p-4 font-bold text-primary-dark'>৳ {payment.amount}</td>
                      <td className='p-4 font-mono text-xs text-muted-foreground flex items-center gap-1.5 pt-5.5'>
                        <Hash className='h-3.5 w-3.5' />
                        {payment.transactionId}
                      </td>
                      <td className='p-4 text-muted-foreground text-xs'>
                        <div className='flex items-center gap-1.5'>
                          <Calendar className='h-3.5 w-3.5' />
                          {new Date(payment.paidAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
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
    </section>
  );
}
