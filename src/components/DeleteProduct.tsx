'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { deleteProduct as deleteProductAction } from '@/actions/product';

interface DeleteProductProps {
  productId: string;
}

export default function DeleteProduct({ productId }: DeleteProductProps) {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  async function handleDeleteProduct() {
    if (!confirm('Are you sure you want to delete this product?')) {
      return;
    }

    setIsPending(true);
    try {
      const res = await deleteProductAction(productId);

      if (res.success) {
        toast.success('Product has been successfully deleted!');
        router.refresh();
        router.push('/dashboard/my-product');
      } else {
        toast.error(res.error || 'Failed to delete product');
      }
    } catch (err: any) {
      console.error(err);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Button
      variant='destructive'
      size='sm'
      disabled={isPending}
      onClick={handleDeleteProduct}
      className='cursor-pointer gap-1.5'
    >
      <Trash2 className='h-4 w-4' />
      <span>{isPending ? 'Deleting...' : 'Delete'}</span>
    </Button>
  );
}
