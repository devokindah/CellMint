import { z } from 'zod';

export const step1Schema = z.object({
  name: z.string().min(1, 'Token name is required').max(50, 'Max 50 characters'),
  symbol: z
    .string()
    .min(2, 'Symbol must be at least 2 characters')
    .max(10, 'Max 10 characters')
    .toUpperCase(),
  description: z.string().max(500, 'Max 500 characters'),
  logoUrl: z.string(),
  website: z.string(),
  twitter: z.string(),
  discord: z.string(),
  telegram: z.string(),
});

export const step2Schema = z.object({
  totalSupply: z
    .string()
    .min(1, 'Total supply is required')
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, 'Must be a positive number'),
  decimals: z.number().min(0, 'Min 0').max(18, 'Max 18'),
  ownerAddress: z
    .string()
    .min(1, 'Owner address is required')
    .refine(
      (val) => val.startsWith('ckb') || val.startsWith('ckt'),
      'Must be a valid CKB address (starts with ckb or ckt)'
    ),
});

export const tokenFormSchema = step1Schema.merge(step2Schema);

export type Step1Data = z.infer<typeof step1Schema>;
export type Step2Data = z.infer<typeof step2Schema>;
export type TokenFormData = z.infer<typeof tokenFormSchema>;
