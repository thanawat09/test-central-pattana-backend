import { Body, Controller, HttpCode, HttpStatus, Post, Req, UnauthorizedException, UsePipes } from '@nestjs/common';
import { Request } from 'express';
import { ZodValidationPipe } from 'src/common/pipes/zod-validation.pipe';
import { DeleteFavoriteDto, deleteFavoriteSchema } from 'src/modules/favorite/dto/delete-favorite.dto';
import { CreateFavoriteDto, createFavoriteSchema } from './dto/create-favorite.dto';
import { FavoriteService } from './favorite.service';

@Controller('favorite')
export class FavoriteController {
  constructor(private readonly favoriteService: FavoriteService) { }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UsePipes(new ZodValidationPipe(createFavoriteSchema))
  createFavorite(@Req() req: Request, @Body() createFavoriteDto: CreateFavoriteDto) {
    if (!req?.userId) {
      throw new UnauthorizedException('Unauthorized');
    }

    const userId = req.userId;
    const propertyId = createFavoriteDto.propertyId;

    return this.favoriteService.createFavorite({ propertyId, userId });
  }

  @Post('delete')
  @HttpCode(HttpStatus.NO_CONTENT)
  @UsePipes(new ZodValidationPipe(deleteFavoriteSchema))
  deleteFavorite(@Req() req: Request, @Body() deleteFavoriteDto: DeleteFavoriteDto) {
    if (!req?.userId) {
      throw new UnauthorizedException('Unauthorized');
    }
    const userId = req.userId;
    const propertyId = deleteFavoriteDto.propertyId;
    return this.favoriteService.deleteFavorite({ propertyId, userId });
  }


}
