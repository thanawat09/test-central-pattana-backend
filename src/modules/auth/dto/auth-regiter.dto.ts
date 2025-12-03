import { z } from 'zod';

export const registerSchema = z
    .object({
        username: z.string().min(1, { message: "username is required" }).trim(),
    })
    .required();

export type RegisterDto = z.infer<typeof registerSchema>;
