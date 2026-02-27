import {
  IsString, IsOptional, IsArray,
  ValidateNested, ArrayMinSize, IsNumber, Min, IsInt,
  IsUUID,
} from 'class-validator';
import { Type } from 'class-transformer';

class OrderItemDto {
  @IsUUID()
  dishId: string;

  @IsInt()
  @Min(1, { message: 'Số lượng phải >= 1' })
  quantity: number;
}

export class CreateOrderDto {
  @IsOptional()
  @IsString()
  note?: string;

  @IsArray()
  @ArrayMinSize(1, { message: 'Đơn hàng phải có ít nhất 1 món' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];
}