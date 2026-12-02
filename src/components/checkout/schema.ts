import { z } from 'zod';

/** Bangladesh-friendly but tolerant phone check: 10–15 digits, optional leading +. */
export const checkoutSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name').max(80),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s-]{10,18}$/, 'Enter a valid phone number')
    .refine(
      (v) => v.replace(/\D/g, '').length >= 10 && v.replace(/\D/g, '').length <= 15,
      'Enter a valid phone number',
    ),
  district: z.string().trim().min(2, 'Enter your district or city').max(60),
  area: z.string().trim().min(2, 'Enter your delivery area').max(80),
  address: z.string().trim().min(8, 'Please enter the complete delivery address').max(300),
  notes: z.string().trim().max(300).optional(),
});

export type CheckoutForm = z.infer<typeof checkoutSchema>;
