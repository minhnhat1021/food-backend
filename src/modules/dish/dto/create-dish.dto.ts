import {
  IsString, IsNotEmpty, IsNumber, Min,
  IsArray, ValidateNested, ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';

class RecipeItemDto {
  id?: string;
  
  @IsString()
  ingredientId: string;

  @IsNumber()
  @Min(0.01, { message: 'Định lượng phải lớn hơn 0' })
  quantityRequired: number;
}

export class CreateDishDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  description?: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsArray()
  @ArrayMinSize(1, { message: 'Món ăn phải có ít nhất 1 nguyên liệu' })
  @ValidateNested({ each: true })
  @Type(() => RecipeItemDto)
  recipeItems: RecipeItemDto[];
}