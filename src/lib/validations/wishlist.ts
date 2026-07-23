import { z } from 'zod';

// ─── Wishlist Toggle Schema ────────────────────────────────────────────────────
export const toggleWishlistSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
});

export type ToggleWishlistInput = z.infer<typeof toggleWishlistSchema>;
