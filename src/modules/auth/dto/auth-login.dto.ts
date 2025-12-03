import { z } from 'zod';

export const loginSchema = z.object({
    username: z.string().min(1, { message: "username is required" }).trim(),
});

export type LoginDto = z.infer<typeof loginSchema>;