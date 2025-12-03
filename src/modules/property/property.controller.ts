import { Controller, Get, Param, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { GetPropertyDto } from 'src/modules/property/dto/get-property.dto';
import { PropertyService } from './property.service';


@Controller('property')
export class PropertyController {
  constructor(private readonly propertyService: PropertyService) { }

  @Get()
  async getProperties(@Req() req: Request, @Query() query: GetPropertyDto) {
    return await this.propertyService.getProperties(query, req.userId);
  }

  @Get(':id')
  async getPropertyById(@Req() req: Request, @Param('id') id: string) {
    return await this.propertyService.getProperty(id, req.userId);
  }

}
