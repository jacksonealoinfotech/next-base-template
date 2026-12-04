import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .max(30, 'Phone number is too long.')
    .refine(
      (value) => value === '' || /^[+\d\s().-]{7,30}$/.test(value),
      'Please enter a valid phone number.',
    )
    .optional()
    .or(z.literal('')),
  company: z
    .string()
    .trim()
    .max(100, 'Company name must be 100 characters or fewer.')
    .optional()
    .or(z.literal('')),
  service: z.string().trim().min(1, 'Please select a service area.'),
  budget: z.string().trim().optional().or(z.literal('')),
  subject: z
    .string()
    .trim()
    .min(3, 'Please include a short subject (at least 3 characters).')
    .max(140, 'Subject must be 140 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(20, 'Please share a bit more detail (at least 20 characters).')
    .max(3000, 'Message must be 3000 characters or fewer.'),
  consent: z
    .boolean()
    .refine((value) => value === true, 'Please confirm you agree to our privacy policy.'),
  // Honeypot field for spam bots; valid humans leave this empty.
  website: z.string().max(0, 'Invalid submission.').optional().or(z.literal('')),
});

export type ContactFormSchemaValues = z.infer<typeof contactFormSchema>;
