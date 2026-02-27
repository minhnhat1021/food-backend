import { NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Dish } from 'src/entities/dish.entity';
import { RecipeItem } from 'src/entities/recipe-item.entity';
import { CreateDishDto } from 'src/modules/dish/dto/create-dish.dto';
import { UpdateDishDto } from 'src/modules/dish/dto/update-dish.dto';
import { ILike, Repository } from 'typeorm';

export class DishRepository extends Repository<Dish> {
    constructor(
        @InjectRepository(Dish)
        repository: Repository<Dish>,
    ) {
        super(repository.target, repository.manager, repository.queryRunner);
    }

    async findAll({ options, filter }: {options: { page: number; limit: number}; filter?: any }) {
        const { page = 1, limit = 10 } = options;
        const skip = (page - 1) * limit;
        const filterObj = typeof filter === 'string' ? JSON.parse(filter) : filter;
        const search = filterObj?.name;
        const [items, total] = await this.findAndCount({
            relations: { recipeItems: { ingredient: true } },
            skip,
            take: limit,
            order: { createdAt: 'DESC' },
            where: search ? { name: ILike(`%${search}%`) } : {},
        });
    
        return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
    }
    
    async show(id: string): Promise<Dish> {
        const dish = await this.findOne({
          where: { id },
          relations: { recipeItems: { ingredient: true } },
        });
        if (!dish) throw new NotFoundException(`Không tìm thấy món ăn với ID ${id}`);
        return dish;
    }
    
    async store(dto: CreateDishDto): Promise<Dish> {
        const dish = this.create({
          name: dto.name,
          description: dto.description,
          price: dto.price,
          recipeItems: dto.recipeItems.map((item) => ({
            ingredientId: item.ingredientId,
            quantityRequired: item.quantityRequired,
          }))  as unknown as RecipeItem[],
        });
        console.log('dish', dish)
        return this.save(dish);
    }
    async updateDish(id: string, dto: UpdateDishDto): Promise<Dish> {
        const dish = await this.findOne({ 
            where: { id }, 
            relations: { recipeItems: true } 
        });
        if (!dish) throw new NotFoundException(`Không tìm thấy món ăn với ID ${id}`);
    
        dish.name = dto.name;
        dish.description = dto.description;
        dish.price = dto.price;
       
        const newIds = dto.recipeItems.filter(item => item.id).map(item => item.id);
        const idsToDelete = dish.recipeItems.filter(item => !newIds.includes(item.id));
        if (idsToDelete.length > 0) {
            await this.manager.delete(RecipeItem, idsToDelete.map(i => i.id));
        }
    
        dish.recipeItems = dto.recipeItems.map((item) =>
            this.manager.create(RecipeItem, {
                id: item.id,  
                dishId: id,
                ingredientId: item.ingredientId,
                quantityRequired: item.quantityRequired,
            })
        );
    
        return this.save(dish);
    }
    async removeDish(id: string) {
        const dish = await this.findOne({ where: { id } });
        if (!dish) throw new NotFoundException(`Không tìm thấy món ăn với ID ${id}`);
        await this.remove(dish);
        return true;
    }
}
