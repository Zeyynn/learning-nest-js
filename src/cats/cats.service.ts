import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { Cat } from './cat.model';
import { CreateCatInput } from './dto/create-cat.input';
import { UpdateCatInput } from './dto/update-cat.input';

@Injectable()
export class CatsService {
  constructor(@InjectRepository(Cat) private catsRepo: Repository<Cat>) {}

  async findAll(options?: { skip?: number; take?: number; search?: string }) {
    const [items, total] = await this.catsRepo.findAndCount({
      where: options?.search ? { name: Like(`%${options.search}%`) } : {},
      skip: options?.skip,
      take: options?.take,
    });
    return { items, total };
  }

  findOne(id: number) {
    return this.catsRepo.findOneBy({ id: Number(id) });
  }
  create(input: CreateCatInput) {
    return this.catsRepo.save(this.catsRepo.create(input));
  }
  async update(id: number, input: Partial<UpdateCatInput>) {
    const cat = await this.findOne(id);
    if (!cat) throw new NotFoundException(`Cat ${id} not found`);
    Object.assign(cat, input);
    return this.catsRepo.save(cat);
  }
  async remove(id: number) {
    const result = await this.catsRepo.delete(Number(id));
    if (!result.affected) throw new NotFoundException(`Cat ${id} not found`);
    return true;
  }
}
