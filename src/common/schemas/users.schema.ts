import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UsersDocument = HydratedDocument<Users>;

@Schema({ timestamps: true, collection: 'users' })
export class Users {

    @Prop({ required: true })
    username?: string;
}

export const UsersSchema = SchemaFactory.createForClass(Users);
