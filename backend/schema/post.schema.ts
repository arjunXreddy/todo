import { z } from 'zod';

export const postSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(2).max(100),
  description: z.string().min(2).max(1000),
});
