import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6).max(100)
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
  identifier: z.string().optional()
});

export const createPostSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().min(10).max(10000),
  imageUrl: z.string().url().optional()
});

export const updatePostSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  content: z.string().min(10).max(10000).optional(),
  imageUrl: z.string().url().optional()
});

export const addCommentSchema = z.object({
  content: z.string().min(1).max(1000),
  postId: z.string().regex(/^[0-9a-fA-F]{24}$/)
});

export const paginationSchema = z.object({
  first: z.number().int().min(1).max(100).optional(),
  after: z.string().optional(),
  last: z.number().int().min(1).max(100).optional(),
  before: z.string().optional()
});
