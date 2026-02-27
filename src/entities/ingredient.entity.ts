import { Column, Entity, OneToMany } from 'typeorm';
import { RecipeItem } from './recipe-item.entity';
import { BaseEntity } from 'src/base/base.entity';

@Entity('Ingredients')
export class Ingredient extends BaseEntity {

  @Column({ name: 'Name', length: 255 })
  name: string;

  @Column({ name: 'Unit', length: 50 })
  unit: string;

  @Column({ name: 'StockQuantity', type: 'decimal', precision: 10, scale: 2, default: 0 })
  stockQuantity: number;

  @OneToMany(() => RecipeItem, (recipeItem) => recipeItem.ingredient)
  recipeItems: RecipeItem[];
}