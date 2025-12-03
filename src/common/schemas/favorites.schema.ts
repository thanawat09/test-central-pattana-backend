import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { FavoriteStatus } from 'src/common/enum/favorite.enum';

export type FavoritesDocument = HydratedDocument<Favorites>;

@Schema({ timestamps: true, collection: 'favorites' })
export class Favorites {
    @Prop()
    userId: Types.ObjectId;

    @Prop()
    propertyId: Types.ObjectId;

    @Prop({ enum: FavoriteStatus })
    status: FavoriteStatus;
}

export const FavoritesSchema = SchemaFactory.createForClass(Favorites);
