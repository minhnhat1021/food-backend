import { Logger, NotFoundException, UnprocessableEntityException } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { Dish } from 'src/entities/dish.entity';
import { Ingredient } from 'src/entities/ingredient.entity';
import { OrderItem } from 'src/entities/order-item.entity';
import { Order } from 'src/entities/order.entity';
import { CreateOrderDto } from 'src/modules/order/dto/create-order.dto';
import { RedisService } from 'src/redis/redis.service';
import { DataSource, In, Repository } from 'typeorm';


interface InsufficientStock {
    ingredientId: string;
    ingredientName: string;
    unit: string;
    required: number;
    available: number;
    shortage: number;
  }
export class OrderRepository extends Repository<Order> {
    private readonly logger = new Logger('OrderService');

    constructor(
        @InjectRepository(Order)
        repository: Repository<Order>,
        @InjectDataSource() private readonly dataSource: DataSource,
        private readonly redisService: RedisService
    ) {
        super(repository.target, repository.manager, repository.queryRunner);
    }

    async findAll({ options, filter }: {options: { page: number; limit: number}; filter?: any }) {
        const { page = 1, limit = 10 } = options;
        const skip = (page - 1) * limit;
    
    const [items, total] = await this.findAndCount({
            relations: { items: { dish: true } },
            skip,
            take: limit,
            order: { createdAt: 'DESC' },
        });

        return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
    }

    async show(id: string): Promise<Order> {
        const order = await this.findOne({
            where: { id },
            relations: { items: { dish: true } },
        });
        if (!order) throw new NotFoundException(`Không tìm thấy đơn hàng ID ${id}`);
        return order;
    }

    async store(dto: CreateOrderDto): Promise<Order> {
        
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            const orderCode = await this.redisService.generateOrderNumber('DH');

            // lấy danh sách món ăn order
            const dishIds = dto.items.map((i) => i.dishId);
            const dishes = await queryRunner.manager.find(Dish, {
                where: { id: In(dishIds) },
                relations: { recipeItems: { ingredient: true } },
            });

            // check tẩt cả món ăn tồn tại hay k
            const foundDishIds = dishes.map((d) => d.id);
            const missingDishIds = dishIds.filter((id) => !foundDishIds.includes(id));
            if (missingDishIds.length > 0) {
                throw new NotFoundException(
                    `Không tìm thấy món ăn với ID: ${missingDishIds.join(', ')}`,
                );
            }

            // Tính tổng nguyên liệu cần cho các món ăn đã order
            const ingredientNeedMap = new Map<
                string,
                { needed: number; ingredient: Ingredient }
            >();
            for (const orderItem of dto.items) {
                const dish = dishes.find((d) => d.id === orderItem.dishId)!;

                for (const recipeItem of dish.recipeItems) {
                    const totalNeeded =
                        Number(recipeItem.quantityRequired) * orderItem.quantity;

                    if (ingredientNeedMap.has(recipeItem.ingredientId)) {
                        ingredientNeedMap.get(recipeItem.ingredientId)!.needed +=
                            totalNeeded;
                        } else {
                        ingredientNeedMap.set(recipeItem.ingredientId, {
                            needed: totalNeeded,
                            ingredient: recipeItem.ingredient,
                        });
                    }
                }
            }
           
            // lock các row tránh race condition, trong trường hợp nhiều người đặt và thực tế đã hết nguyên liệu nhưng vẫn trừ tồn kho về âm
            const ingredientIds = Array.from(ingredientNeedMap.keys());
            const lockedIngredients = await queryRunner.manager
                .createQueryBuilder(Ingredient, 'ingredient')
                .setLock('pessimistic_write') 
                .whereInIds(ingredientIds)
                .getMany();

            
            const insufficientItems: InsufficientStock[] = [];

            for (const ingredient of lockedIngredients) {
                // lấy lượng cần và lượng nguyên liệu còn trong kho
                const { needed } = ingredientNeedMap.get(ingredient.id)!;
                const available = Number(ingredient.stockQuantity);

                if (available < needed) {
                    insufficientItems.push({
                        ingredientId: ingredient.id,
                        ingredientName: ingredient.name,
                        unit: ingredient.unit,
                        required: needed,
                        available,
                        shortage: Number((needed - available).toFixed(2)),
                    });
                }
            }
            console.log('insufficientItems', insufficientItems)
            // nếu thiếu nguyên liệu
            if (insufficientItems.length > 0) {
                throw new UnprocessableEntityException({
                    error: 'INSUFFICIENT_STOCK',
                    message: 'Không đủ nguyên liệu để tạo đơn hàng',
                    details: insufficientItems,
                });
            }

            // trừ lượng nguyên liệu thực
            for (const ingredient of lockedIngredients) {
                const { needed } = ingredientNeedMap.get(ingredient.id)!;
                ingredient.stockQuantity = Number(
                    (Number(ingredient.stockQuantity) - needed).toFixed(2),
                );
                await queryRunner.manager.save(Ingredient, ingredient);
                }

                // tạo order
                const dishMap = new Map(dishes.map((d) => [d.id, d]));
                let totalPrice = 0;

                const orderItems: Partial<OrderItem>[] = dto.items.map((item) => {
                const dish = dishMap.get(item.dishId)!;
                const unitPrice = Number(dish.price);
                totalPrice += unitPrice * item.quantity;

                return {
                    dishId: item.dishId,
                    quantity: item.quantity,
                    unitPrice,
                };
            });

            const order = queryRunner.manager.create(Order, {
                code: orderCode,
                note: dto.note,
                totalPrice: Number(totalPrice.toFixed(2)),
                items: orderItems as OrderItem[],
            });

            const savedOrder = await queryRunner.manager.save(Order, order);

            
            await queryRunner.commitTransaction();

            return this.findOne({where: {id: savedOrder.id}});
        } catch (error) {
            await queryRunner.rollbackTransaction();
            // this.logger.error(`Order không thành công: ${error.message}`);
            throw error;
        } finally {
            await queryRunner.release();
        }
    }
}
