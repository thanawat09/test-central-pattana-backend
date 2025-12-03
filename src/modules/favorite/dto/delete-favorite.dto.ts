import { Types } from 'mongoose';
import { z } from 'zod';

export const deleteFavoriteSchema = z.object({
    propertyId: z.string().refine(
        (val) => Types.ObjectId.isValid(val),
        { message: "Invalid MongoDB ObjectId" }
    ),
});

export type DeleteFavoriteDto = z.infer<typeof deleteFavoriteSchema>;