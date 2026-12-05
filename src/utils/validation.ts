import { z } from 'zod';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[a-zA-Z0-9._-]+$/;

export const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, 'Username or email is required.')
    .refine(
      value => {
        if (value.includes('@')) {
          return EMAIL_REGEX.test(value);
        }
        return value.length >= 3 && USERNAME_REGEX.test(value);
      },
      {
        message:
          'Enter a valid username (min 3 characters, no spaces) or email address.',
      },
    ),
  password: z
    .string()
    .min(1, 'Password is required.')
    .min(6, 'Password must be at least 6 characters.'),
});

export const registerSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(2, 'First name must be at least 2 characters.'),
    lastName: z
      .string()
      .trim()
      .min(2, 'Last name must be at least 2 characters.'),
    username: z
      .string()
      .trim()
      .min(3, 'Username must be at least 3 characters.')
      .regex(
        USERNAME_REGEX,
        'Username may only contain letters, numbers, dots, underscores, or hyphens.',
      ),
    email: z
      .string()
      .trim()
      .min(1, 'Email is required.')
      .regex(EMAIL_REGEX, 'Enter a valid email address.'),
    password: z
      .string()
      .min(6, 'Password must be at least 6 characters.'),
    confirmPassword: z
      .string()
      .min(1, 'Please confirm your password.'),
  })
  .refine(data => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;

export function validateLoginInput(values: LoginFormValues) {
  return loginSchema.safeParse(values);
}

export function validateRegisterInput(values: RegisterFormValues) {
  return registerSchema.safeParse(values);
}
