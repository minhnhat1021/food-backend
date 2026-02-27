import { IsString, IsNotEmpty, IsNumber, Min, MaxLength } from 'class-validator';

export class CreateIngredientDto {
  @IsString()
  @IsNotEmpty({ message: 'Tên nguyên liệu không được để trống' })
  @MaxLength(255)
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'Đơn vị không được để trống' })
  @MaxLength(50)
  unit: string;

  @IsNumber()
  @Min(0, { message: 'Tồn kho không được âm' })
  stockQuantity: number;
}