import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { FavoriteStatus } from 'src/common/enum/favorite.enum';
import { Favorites, FavoritesDocument } from 'src/common/schemas/favorites.schema';
import { PropertyService } from 'src/modules/property/property.service';
import { UsersService } from 'src/modules/users/users.service';

@Injectable()
export class FavoriteService {
  constructor(
    @InjectModel(Favorites.name)
    public favoritesModel: Model<FavoritesDocument>,
    private readonly usersService: UsersService,
    private readonly propertyService: PropertyService
  ) {
  }

  async createFavorite(reqData: { propertyId: string, userId: string }) {
    const userId = new Types.ObjectId(reqData.userId);
    const propertyId = new Types.ObjectId(reqData.propertyId);

    const user = await this.usersService.getUserById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const property = await this.propertyService.getPropertyById(propertyId);
    if (!property) {
      throw new NotFoundException('Property not found');
    }

    const favorite = await this.favoritesModel.findOne({ userId, propertyId });
    if (favorite) {
      if (favorite.status === FavoriteStatus.ACTIVE) {
        throw new ConflictException('Favorite already exists');
      } else { // update status to active
        favorite.status = FavoriteStatus.ACTIVE;
        await favorite.save();
      }
    } else {
      await this.favoritesModel.create({ userId, propertyId, status: FavoriteStatus.ACTIVE });
    }
  }

  async deleteFavorite(reqData: { propertyId: string, userId: string }) {
    const userId = new Types.ObjectId(reqData.userId);
    const propertyId = new Types.ObjectId(reqData.propertyId);

    const favorite = await this.favoritesModel.findOne({ userId, propertyId });
    if (!favorite) {
      throw new NotFoundException('Favorite not found');
    }
    if (favorite.status === FavoriteStatus.INACTIVE) {
      throw new ConflictException('Favorite already deleted');
    }

    favorite.status = FavoriteStatus.INACTIVE;
    await favorite.save();
  }
}
