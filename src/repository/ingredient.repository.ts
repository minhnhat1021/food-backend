import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Ingredient } from 'src/entities/ingredient.entity';
import { CreateIngredientDto } from 'src/modules/ingredient/dto/create-ingredient.dto';
import { UpdateIngredientDto } from 'src/modules/ingredient/dto/update-ingredient.dto';
import { ILike, Repository } from 'typeorm';

export class IngredientRepository extends Repository<Ingredient> {
    constructor(
        @InjectRepository(Ingredient)
        repository: Repository<Ingredient>,
    ) {
        super(repository.target, repository.manager, repository.queryRunner);
    }

    async findAll({ options, filter }: {options: { page: number; limit: number}; filter?: any }) {
        const { page = 1, limit = 10,  } = options;
        const skip = (page - 1) * limit;
      
        const filterObj = typeof filter === 'string' ? JSON.parse(filter) : filter;
        const search = filterObj?.name;
        const where = search ? { name: ILike(`%${search}%`) } : {};
    
        const [items, total] = await this.findAndCount({
          skip,
          take: limit,
          order: { createdAt: 'DESC' },
          where,
        });
    
        return {
          items,
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        };
      }
    
    async show(id: string): Promise<Ingredient> {
        const ingredient = await this.findOne({ where: { id } });
        if (!ingredient) {
          throw new NotFoundException(`Không tìm thấy nguyên liệu với ID ${id}`);
        }
        return ingredient;
    }
    
    async store(dto: CreateIngredientDto): Promise<Ingredient> {
        // Kiểm tra tên trùng
        const exists = await this.findOne({
        where: { name: dto.name },
        });
        if (exists) {
        throw new ConflictException(`Nguyên liệu "${dto.name}" đã tồn tại`);
        }
    
        const ingredient = this.create(dto);
        return this.save(ingredient);
    }
    
    async updateIngredient(id: string, dto: UpdateIngredientDto): Promise<Ingredient> {
        const ingredient = await this.findOne({ where: { id } });
        Object.assign(ingredient, dto);
        return this.save(ingredient);
    }
    
    async removeIngredient(id: string) {
      const ingredient = await this.findOne({ 
          where: { id },
          relations: { recipeItems: true }
      });
      if (!ingredient) throw new NotFoundException(`Không tìm thấy nguyên liệu với ID ${id}`);
  
      if (ingredient.recipeItems?.length > 0) {
          throw new ConflictException(`Nguyên liệu "${ingredient.name}" đang được dùng trong ${ingredient.recipeItems.length} công thức, không thể xóa`);
      }
  
      await this.remove(ingredient);
      return true;
  }
}
