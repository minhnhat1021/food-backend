import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Dish } from 'src/entities/dish.entity';
import { RecipeItem } from 'src/entities/recipe-item.entity';
import { DishController } from './controllers/dish.controller';
import { DishService } from './services/dish.service';


@Module({
  imports: [TypeOrmModule.forFeature([Dish, RecipeItem])],
  controllers: [DishController],
  providers: [DishService],
  exports: [DishService],
})
export class DishModule {}