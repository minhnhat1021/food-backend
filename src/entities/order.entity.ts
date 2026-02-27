import { Column, Entity, OneToMany } from 'typeorm';
import { OrderItem } from './order-item.entity';
import { BaseEntity } from 'src/base/base.entity';

export enum OrderStatus {
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
}

@Entity('Orders')
export class Order extends BaseEntity {

  @Column({ name: 'Status', type: 'enum', enum: OrderStatus, default: OrderStatus.CONFIRMED })
  status: OrderStatus;

  @Column({ name: 'TotalPrice', type: 'decimal', precision: 12, scale: 2 })
  totalPrice: number;

  @Column({ name: 'Note', type: 'text', nullable: true })
  note: string;

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true })
  items: OrderItem[];

  @Column({ name: 'Code', unique: true, nullable: true })
  code: string;
}