import { z } from 'zod';

// ─── Add Product Form Schema ───────────────────────────────────────────────────
export const addProductSchema = z.object({
  productName: z
    .string()
    .min(2, 'Product name must be at least 2 characters')
    .max(100, 'Product name is too long'),
  shortDesc: z
    .string()
    .min(5, 'Short description must be at least 5 characters')
    .max(200, 'Short description is too long'),
  fullDesc: z
    .string()
    .min(10, 'Full description must be at least 10 characters')
    .max(2000, 'Full description is too long'),
  productPrice: z.coerce
    .number()
    .positive('Price must be a positive number')
    .max(999999, 'Price is too high'),
  photo: z
    .any()
    .refine(
      (files: FileList) => files?.length > 0,
      'Product photo is required',
    ),
});

export type AddProductInput = z.infer<typeof addProductSchema>;
