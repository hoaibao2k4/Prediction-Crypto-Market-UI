import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().min(3, { error: 'Username must be at least 3 characters' }),
  password: z.string().min(6, { error: 'Password must be at least 6 characters' }),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  username: z.string().min(3, { error: 'Username must be at least 3 characters' }),
  email: z.email({ error: 'Invalid email address' }),
  password: z.string().min(6, { error: 'Password must be at least 6 characters' }),
});

export type RegisterFormData = z.infer<typeof registerSchema>;
