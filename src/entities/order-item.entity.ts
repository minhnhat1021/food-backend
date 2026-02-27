import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { Dish } from './dish.entity';
import { Order } from './order.entity';
import { BaseEntity } from 'src/base/base.entity';

@Entity('OrderItems')
export class OrderItem extends BaseEntity {

  @ManyToOne(() => Order, (order) => order.items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'OrderId' })
  order: Order;

  @Column({ name: 'OrderId' })
  orderId: string;

  @ManyToOne(() => Dish, { eager: true })
  @JoinColumn({ name: 'DishId' })
  dish: Dish;

  @Column({ name: 'DishId' })
  dishId: string;

  @Column({ name: 'Quantity' })
  quantity: number;

  @Column({ name: 'UnitPrice', type: 'decimal', precision: 12, scale: 2 })
  unitPrice: number;
}