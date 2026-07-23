'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import Container from '@/components/Container';
import SectionTitle from '@/components/SectionTitle';
import { addProduct } from '@/actions/product';
import { addProductSchema, AddProductInput } from '@/lib/validations/product';
import { uploadImageToImgBB } from '@/actions/upload';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export default function AddProduct() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(addProductSchema),
  });

  async function handleAddProduct(data: any) {

    setIsPending(true);
    const photoToastId = toast.loading('Uploading product image...');

    try {
      const imageFile = data.photo[0];
      const formData = new FormData();
      formData.append('image', imageFile);

      const uploadResult = await uploadImageToImgBB(formData);

      if (!uploadResult.success) {
        throw new Error(uploadResult.error || 'Image upload failed');
      }

      const photoUrl = uploadResult.url;

      toast.loading('Saving product to database...', { id: photoToastId });

      const response = await addProduct({
        productName: data.productName,
        shortDesc: data.shortDesc,
        fullDesc: data.fullDesc,
        productPrice: data.productPrice,
        photoUrl,
      });

      if (response.success) {
        toast.success('Successfully product has been added', { id: photoToastId });
        reset();
        router.push('/dashboard/my-product');
      } else {
        toast.error(response.error || 'Failed to add product', { id: photoToastId });
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || 'Something went wrong', { id: photoToastId });
    } finally {
      setIsPending(false);
    }
  }

  return (
    <section className='h-full'>
      <Container>
        <SectionTitle
          title='Add Product'
          desc='Where every pet finds what they love'
        />
        <form
          className='max-w-2xl mx-auto space-y-6 bg-card p-6 rounded-xl border border-border shadow-sm'
          onSubmit={handleSubmit(handleAddProduct)}
        >
          <div className='space-y-2'>
            <Label htmlFor='p-name'>Product Name</Label>
            <Input
              id='p-name'
              type='text'
              placeholder='Enter product name'
              disabled={isPending}
              {...register('productName')}
            />
            {errors.productName && (
              <p className='text-destructive text-xs'>{errors.productName.message}</p>
            )}
          </div>

          <div className='space-y-2'>
            <Label htmlFor='p-short-desc'>Short Description</Label>
            <Input
              id='p-short-desc'
              type='text'
              placeholder='Brief summary of the product'
              disabled={isPending}
              {...register('shortDesc')}
            />
            {errors.shortDesc && (
              <p className='text-destructive text-xs'>{errors.shortDesc.message}</p>
            )}
          </div>

          <div className='space-y-2'>
            <Label htmlFor='p-full-desc'>Full Description</Label>
            <Textarea
              id='p-full-desc'
              placeholder='Detailed description, features, specs...'
              rows={5}
              disabled={isPending}
              {...register('fullDesc')}
            />
            {errors.fullDesc && (
              <p className='text-destructive text-xs'>{errors.fullDesc.message}</p>
            )}
          </div>

          <div className='space-y-2'>
            <Label htmlFor='p-price'>Product Price (৳)</Label>
            <Input
              id='p-price'
              type='number'
              step={0.1}
              placeholder='Product price'
              disabled={isPending}
              {...register('productPrice')}
            />
            {errors.productPrice && (
              <p className='text-destructive text-xs'>{errors.productPrice.message}</p>
            )}
          </div>

          <div className='space-y-2'>
            <Label htmlFor='image'>Product Photo</Label>
            <Input
              id='image'
              type='file'
              accept='image/*'
              disabled={isPending}
              className='cursor-pointer file:font-medium file:text-primary file:bg-primary/10 file:rounded-md file:border-0 file:px-2.5 file:py-1 file:mr-2 hover:file:bg-primary/20 file:transition-colors'
              {...register('photo')}
            />
            {errors.photo && (
              <p className='text-destructive text-xs'>
                {errors.photo.message as string}
              </p>
            )}
          </div>

          <Button type='submit' disabled={isPending} className='w-full py-6 font-semibold bg-gradient-to-r from-grad-1 to-grad-2 text-white border-none shadow-none hover:opacity-90 transition-opacity'>
            {isPending ? (
              <>
                <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                Adding Product...
              </>
            ) : (
              'Add Product'
            )}
          </Button>
        </form>
      </Container>
    </section>
  );
}
