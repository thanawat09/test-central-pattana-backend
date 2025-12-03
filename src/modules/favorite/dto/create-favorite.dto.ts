import { Types } from 'mongoose';
import { z } from 'zod';

export const createFavoriteSchema = z.object({
    propertyId: z.string().refine(
        (val) => Types.ObjectId.isValid(val),
        { message: "Invalid MongoDB ObjectId" }
    ),
});

export type CreateFavoriteDto = z.infer<typeof createFavoriteSchema>;