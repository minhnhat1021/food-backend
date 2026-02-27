import { PartialType } from '@nestjs/mapped-types';
import { CreateIngredientDto } from './create-ingredient.dto';

// PartialType làm tất cả field optional
export class UpdateIngredientDto extends PartialType(CreateIngredientDto) {}