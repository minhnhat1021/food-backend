import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { OrderRepository } from './order.repository';
import { IngredientRepository } from './ingredient.repository';
import { DishRepository } from './dish.repository';
import { Ingredient } from 'src/entities/ingredient.entity';
import { Dish } from 'src/entities/dish.entity';
import { OrderItem } from 'src/entities/order-item.entity';
import { Order } from 'src/entities/order.entity';
import { RecipeItem } from 'src/entities/recipe-item.entity';


@Global()
@Module({
    imports: [
        TypeOrmModule.forFeature([
            Ingredient,
            Dish,
            OrderItem,
            Order,
            RecipeItem

        ]),
    ],
    providers: [
        IngredientRepository,
        DishRepository,
        OrderRepository,
    ],
    exports: [
        IngredientRepository,
        DishRepository,
        OrderRepository,
    ],
})
export class RepositoryModule {}
