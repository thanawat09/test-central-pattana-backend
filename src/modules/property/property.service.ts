import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, PipelineStage, Types } from 'mongoose';
import { FavoriteStatus } from 'src/common/enum/favorite.enum';
import { DataList } from 'src/common/interfaces/http-response.interface';
import { PropertyModel } from 'src/common/models/property.model';
import { Properties, PropertiesDocument } from 'src/common/schemas/properties.schema';
import { parseFilters, parseOrderBy } from 'src/common/utils/parse-query';
import { GetPropertyDto, GetPropertyFilter } from 'src/modules/property/dto/get-property.dto';

@Injectable()
export class PropertyService {
  constructor(
    @InjectModel(Properties.name)
    public readonly propertiesModel: Model<PropertiesDocument>,
  ) { }


  async getPropertyById(id: Types.ObjectId) {
    return await this.propertiesModel.findById(id);
  }

  private async getPropertiesWithFavoriteQuery(id?: string): Promise<PipelineStage[]> {

    const userId = id ? new Types.ObjectId(id) : undefined;
    const pipelineStage: PipelineStage[] = [
      // join กับ favorites
      {
        $lookup: {
          from: 'favorites',
          localField: '_id',
          foreignField: 'propertyId',
          as: 'favorite'
        }
      },
      // เพิ่มฟิลด์ isFavorite
      {
        $addFields: {
          id: "$_id",
          isFavorite: {
            $gt: [
              {
                $size: {
                  $filter: {
                    input: '$favorite',
                    as: 'fav',
                    cond: {
                      $and: [
                        {
                          $eq: ['$$fav.userId', userId]
                        },
                        {
                          $eq: ['$$fav.status', FavoriteStatus.ACTIVE]
                        }
                      ]
                    }
                  }
                }
              },
              0
            ]
          },

        }
      },
      {
        $project: {
          favorite: 0,
          _id: 0,
        }
      }
    ];

    return pipelineStage;
  }
  private async getPropertyFilterQuery({ id, search, isFavorite }: { id?: string, search?: string, isFavorite?: string }): Promise<PipelineStage> {

    const filter: Record<string, unknown> = {};

    if (id) {
      filter['id'] = new Types.ObjectId(id)
    }
    if (search) {
      filter['$or'] = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ]
    }

    const pipelineStage: PipelineStage =
    {
      $match: filter
    }
    if (isFavorite === 'true') {
      pipelineStage.$match.isFavorite = true;
    }

    return pipelineStage;
  }
  private async getPropertiesWithPaginationQuery(skip: number, limit: number, sort: Record<string, 1 | -1> | undefined): Promise<PipelineStage> {

    const pipelineStage: PipelineStage = {
      $facet: {
        metadata: [{ $count: "total" }],
        data: [
          { $sort: sort || { created_at: -1 } },
          { $skip: skip },
          { $limit: limit }
        ],
      }
    }

    return pipelineStage;
  }

  //#region from controller
  async getProperties(query: GetPropertyDto, userId?: string) {
    const { filters, orderBy } = query;
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;

    const filterQuery = parseFilters(filters) as GetPropertyFilter;

    const skip = (page - 1) * limit;
    const sort = parseOrderBy(orderBy);

    const pipelineStage = await this.getPropertiesWithFavoriteQuery(userId)
    const filter = await this.getPropertyFilterQuery(filterQuery);
    const filterPagination = await this.getPropertiesWithPaginationQuery(skip, limit, sort);

    pipelineStage.push({ ...filter });
    pipelineStage.push({ ...filterPagination });

    const result = await this.propertiesModel.aggregate(pipelineStage);
    const items = result[0]?.data || [];
    const total = result[0]?.metadata[0]?.total || 0;

    const data: DataList<PropertyModel> = {
      items: items,
      meta: {
        page,
        limit,
        itemCount: items.length,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
      }
    }

    return data;
  }
  async getProperty(id: string, userId?: string) {
    const pipelineStage = await this.getPropertiesWithFavoriteQuery(userId)
    const filter = await this.getPropertyFilterQuery({ id });
    pipelineStage.push({ ...filter });

    const result = await this.propertiesModel.aggregate<PropertyModel[]>(pipelineStage);

    return result[0];
  }
  //#endregion

}
