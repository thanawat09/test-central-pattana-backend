import { MiddlewareConsumer, Module, ValidationPipe } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_PIPE } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { HttpExceptionFilter } from 'src/common/filters/http-exception.filter';
import { LoggerMiddleware } from 'src/common/middlewares/logger.middleware';
import { MongoDBSchemaModule } from 'src/common/schemas/schema.module';
import { AuthModule } from 'src/modules/auth/auth.module';
import { FavoriteModule } from 'src/modules/favorite/favorite.module';
import { PropertyModule } from 'src/modules/property/property.module';
import { UsersModule } from 'src/modules/users/users.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

const {
  MONGODB_CONNECTION,
  JWT_SECRET,
} = process.env;
@Module({
  imports: [
    PropertyModule,
    FavoriteModule,
    UsersModule,
    AuthModule,

    MongoDBSchemaModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '.env.development', '.env.production'],
    }),
    JwtModule.register({
      global: true,
      secret: JWT_SECRET || 'secretKey',
      signOptions: {

      },
    }),
    MongooseModule.forRoot(MONGODB_CONNECTION ?? 'mongodb+srv://thanawat09socialmedia05_db_user:RoO7e5LhaxNyW1aR@cluster0.b7e3tuo.mongodb.net/central-pattana'),

  ],
  controllers: [AppController],
  providers: [AppService,

    {
      provide: APP_PIPE,
      useClass: ValidationPipe,
    },
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware) // เก็บ middleware ไว้ใน consumer
      .forRoutes('*');
  }
}
