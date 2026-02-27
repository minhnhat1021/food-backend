import {
  Controller, Get, Post, Body,
  Param, Query, ParseIntPipe,
} from '@nestjs/common';
import { CreateOrderDto } from '../dto/create-order.dto.js';
import { OrderService } from '../services/order.service.js';


@Controller('orders')
export class OrderController {
  constructor(private readonly service: OrderService) {}

  @Get()
  findAll(
    @Query('page') page?: number, 
    @Query('limit') limit?: number,
    @Query('cond') cond?: any,
  ) {
    return this.service.findAll({ options: { page, limit }, filter: cond ? cond : {} });
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: string) {
    return this.service.show(id);
  }

  @Post()
  create(@Body() dto: CreateOrderDto) {
    return this.service.create(dto);
  }
}