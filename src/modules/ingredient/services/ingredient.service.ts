import {
  Injectable, NotFoundException, ConflictException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';

import { IngredientRepository } from 'src/repository/ingredient.repository';
import { CreateIngredientDto } from '../dto/create-ingredient.dto';
import { UpdateIngredientDto } from '../dto/update-ingredient.dto';

@Injectable()
export class IngredientService {
    constructor(
        private readonly repository: IngredientRepository,
    ) {}

    async findAll({ options, filter }: {options: { page: number; limit: number}; filter?: any }) {
        return await this.repository.findAll({ options, filter });
    }

    async show(id: string) {
        return await this.repository.show(id);
    }

    async update(id: string, body: UpdateIngredientDto) {
        return await this.repository.updateIngredient(id, body);
    }

    async create(data: CreateIngredientDto) {
        try {
            return await this.repository.store(data);
        } catch (error) {
            if (error.response.message) {
                throw new BadRequestException(`${error.response.message}`);
            }
            throw new InternalServerErrorException('Hệ thông đang bận, vui lòng thử lại sau');

        }
    }

    async remove(id: string) {
        try {
            const remove = await this.repository.removeIngredient(id);
            if (remove) {
                return {};
            } else {
                throw new NotFoundException('Không tìm thấy yêu cầu');
            }
        } catch (error) {
            throw new InternalServerErrorException(error?.response?.message || 'Hệ thông đang bận, vui lòng thử lại sau');
        }
    }
}