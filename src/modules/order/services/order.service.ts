import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException
} from '@nestjs/common';
import { OrderRepository } from 'src/repository/order.repository';
import { CreateOrderDto } from '../dto/create-order.dto';


@Injectable()
export class OrderService {
    constructor(
        private readonly repository: OrderRepository,

    ) {}
    async findAll({ options, filter }: {options: { page: number; limit: number}; filter?: { cond?: any  } }) {
        return await this.repository.findAll({ options, filter });
    }

    async show(id: string) {
        return await this.repository.show(id);
    }

    // async update(id: string, body: CreateWarehouseRequestDto) {
    //     return await this.repository.updateWarehouseRequest(id, body);
    // }

    async create(data: CreateOrderDto) {
        try {
            return await this.repository.store(data);
        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }
            throw new InternalServerErrorException('Hệ thống đang bận, vui lòng thử lại sau');

        }
    }

    async remove(id: string) {
        try {
            // const remove = await this.repository.removeOrder(id);
            // if (remove) {
            //     return {};
            // } else {
            //     throw new NotFoundException('Không tìm thấy yêu cầu');
            // }
        } catch (error) {
            throw new InternalServerErrorException('Hệ thông đang bận, vui lòng thử lại sau');
        }
    }
  
}