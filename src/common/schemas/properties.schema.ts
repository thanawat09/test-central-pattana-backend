import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PropertiesDocument = HydratedDocument<Properties>;

@Schema({ timestamps: true, collection: 'properties' })
export class Properties {
    @Prop()
    title: string;

    @Prop()
    description: string;

    @Prop()
    price: number;

    @Prop()
    image: string;

}

export const PropertiesSchema = SchemaFactory.createForClass(Properties);
