import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RepositoryModule } from './repository/repository.module';

import { DatabaseModule } from './database/database.module';
import { DishModule } from './modules/dish/dish.module';
import { IngredientModule } from './modules/ingredient/ingredient.module';
import { OrdersModule } from './modules/order/orders.module';
import { RedisModule } from './redis/redis.module';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: '.env',
        }),
        DatabaseModule,
        RepositoryModule,
        RedisModule,

        IngredientModule,
        DishModule,
        OrdersModule,
        // HealthModule,

    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
