'use client';

import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { toggleWishlist as toggleWishlistAction } from '@/actions/wishlist';

interface AddToWishlistProps {
  productId: string;
  initialIsWishlisted?: boolean;
  enableRefresh?: boolean;
}

export default function AddToWishlist({
  productId,
  initialIsWishlisted = false,
  enableRefresh = false,
}: AddToWishlistProps) {
  const [isWishlisted, setIsWishlisted] = useState(initialIsWishlisted);
  const [isLoading, setIsLoading] = useState(false);
  const { isSignedIn } = useAuth();
  const router = useRouter();

  const toggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isSignedIn) {
      toast.error('Please login to add to wishlist');
      router.push('/login');
      return;
    }

    setIsLoading(true);
    try {
      const res = await toggleWishlistAction(productId);

      if (!res.success) {
        throw new Error(res.error || 'Failed to update wishlist');
      }

      setIsWishlisted(res.isWishlisted || false);

      if (res.isWishlisted) {
        toast.success('Added to wishlist');
      } else {
        toast.success('Removed from wishlist');
      }

      if (enableRefresh) {
        router.refresh();
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={toggleWishlist}
      disabled={isLoading}
      className='p-2 rounded-full bg-white/90 hover:bg-white text-red-500 transition-colors shadow-sm cursor-pointer disabled:opacity-50'
      aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      {isWishlisted ? <FaHeart className='h-4 w-4' /> : <FaRegHeart className='h-4 w-4' />}
    </button>
  );
}
