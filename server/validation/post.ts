// server/validation/post.ts
import { z } from "zod";

export const createPostSchema = z.object({
  title: z.string().min(3),
  content: z.string().min(10),
  published: z.boolean().optional(),
  categories: z.array(z.number()).optional(),
});

export const updatePostSchema = z.object({
  id: z.number(),
  title: z.string().min(3).optional(),
  content: z.string().min(10).optional(),
  published: z.boolean().optional(),
  categories: z.array(z.number()).nullable().optional(),
});

// server/validation/category.ts
export const createCategorySchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
});
