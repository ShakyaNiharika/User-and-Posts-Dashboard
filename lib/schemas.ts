import { z } from 'zod';

export const PostSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(100, 'Title must be 100 characters or less'),
  body: z
    .string()
    .min(1, 'Body is required')
    .max(1000, 'Body must be 1000 characters or less'),
});

export type PostFormData = z.infer<typeof PostSchema>;
