import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { DishRepository } from 'src/repository/dish.repository';
import { CreateDishDto } from '../dto/create-dish.dto';

@Injectable()
export class DishService {
    constructor( private readonly repository: DishRepository) {}

    async findAll({ options, filter }: {options: { page: number; limit: number}; filter?: any }) {
        console.log('filter', filter)
        return await this.repository.findAll({ options, filter });
    }

    async show(id: string) {
        return await this.repository.show(id);
    }

    // async update(id: string, body: CreateWarehouseRequestDto) {
    //     return await this.repository.updateWarehouseRequest(id, body);
    // }

    async create(data: CreateDishDto) {
        try {
            return await this.repository.store(data);
        } catch (error) {
            if (error.response.message) {
                throw new BadRequestException(`${error.response.message}`);
            }
            throw new InternalServerErrorException('Hệ thông đang bận, vui lòng thử lại sau');

        }
    }

    async update(id: string, data: CreateDishDto) {
        try {
            return await this.repository.updateDish(id, data);
        } catch (error) {
            console.log('erro', error)
            if (error.response.message) {
                throw new BadRequestException(`${error.response.message}`);
            }
            throw new InternalServerErrorException('Hệ thông đang bận, vui lòng thử lại sau');

        }
    }

    async remove(id: string) {
        try {
            const remove = await this.repository.removeDish(id);
            if (remove) {
                return {};
            } else {
                throw new NotFoundException('Không tìm thấy yêu cầu');
            }
        } catch (error) {
            throw new InternalServerErrorException('Hệ thông đang bận, vui lòng thử lại sau');
        }
    }
}