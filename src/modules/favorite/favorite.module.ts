import { Module } from '@nestjs/common';
import { PropertyService } from 'src/modules/property/property.service';
import { UsersService } from 'src/modules/users/users.service';
import { FavoriteController } from './favorite.controller';
import { FavoriteService } from './favorite.service';

@Module({
  controllers: [FavoriteController],
  providers: [FavoriteService, UsersService, PropertyService],
})
export class FavoriteModule { }
