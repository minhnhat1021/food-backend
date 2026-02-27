import { PartialType } from '@nestjs/mapped-types';
import { CreateIngredientDto } from 'src/modules/ingredient/dto/create-ingredient.dto';

// PartialType làm tất cả field optional
export class UpdateIngredientDto extends PartialType(CreateIngredientDto) {}