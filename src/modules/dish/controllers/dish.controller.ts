import {
  Controller, Get, Post, Delete,
  Body, Param, Query, ParseIntPipe, HttpCode, HttpStatus,
  Put,
} from '@nestjs/common';
import { CreateDishDto } from '../dto/create-dish.dto.js';
import { DishService } from '../services/dish.service.js';


@Controller('dishes')
export class DishController {
  constructor(private readonly service: DishService) {}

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
  create(@Body() dto: CreateDishDto) {
    return this.service.create(dto);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: CreateDishDto
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}