import { Column, Entity, OneToMany } from 'typeorm';
import { RecipeItem } from './recipe-item.entity';
import { BaseEntity } from 'src/base/base.entity';

@Entity('Dishes')
export class Dish extends BaseEntity {

  @Column({ name: 'Name', length: 255 })
  name: string;

  @Column({ name: 'Description', type: 'text', nullable: true })
  description: string;

  @Column({ name: 'Price', type: 'decimal', precision: 12, scale: 2 })
  price: number;

  @OneToMany(() => RecipeItem, (item) => item.dish, {
    cascade: true,
    eager: true,
  })
  recipeItems: RecipeItem[];
}