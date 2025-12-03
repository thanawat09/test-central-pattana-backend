import { Global, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Favorites, FavoritesSchema } from 'src/common/schemas/favorites.schema';
import { Properties, PropertiesSchema } from 'src/common/schemas/properties.schema';
import { Users, UsersSchema } from 'src/common/schemas/users.schema';


@Global()
@Module({
  imports: [
    MongooseModule.forFeature(
      [
        { name: Users.name, schema: UsersSchema },
        { name: Properties.name, schema: PropertiesSchema },
        { name: Favorites.name, schema: FavoritesSchema },
      ]
    ),

  ],
  controllers: [],
  providers: [],
  exports: [MongooseModule],
})
export class MongoDBSchemaModule { }
