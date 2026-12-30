import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .refine((value) => new TextEncoder().encode(value).length <= 72, 'Password is too long'), // bcrypt limit
});

const DEFAULT_REDIRECT = '/admin/dashboard';

/** Only allows paths on this site, so a crafted login link cannot send the admin elsewhere. */
export const getSafeCallbackUrl = (value: unknown) => {
  if (typeof value !== 'string' || !value.startsWith('/')) return DEFAULT_REDIRECT;
  const base = 'http://localhost';
  try {
    const url = new URL(value, base);
    return url.origin === base ? `${url.pathname}${url.search}` : DEFAULT_REDIRECT;
  } catch {
    return DEFAULT_REDIRECT;
  }
};
