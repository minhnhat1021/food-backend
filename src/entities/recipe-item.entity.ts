import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { Dish } from './dish.entity';
import { Ingredient } from './ingredient.entity';
import { BaseEntity } from 'src/base/base.entity';

@Entity('RecipeItems')
export class RecipeItem extends BaseEntity {

  @ManyToOne(() => Dish, (dish) => dish.recipeItems, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'DishId' })
  dish: Dish;

  @Column({ name: 'DishId' })
  dishId: string;

  @ManyToOne(() => Ingredient, { eager: true })
  @JoinColumn({ name: 'IngredientId' })
  ingredient: Ingredient;

  @Column({ name: 'IngredientId' })
  ingredientId: string;

  @Column({ name: 'QuantityRequired', type: 'decimal', precision: 10, scale: 2 })
  quantityRequired: number;
}