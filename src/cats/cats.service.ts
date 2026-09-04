import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cat } from './cat.model';
import { CreateCatInput } from './dto/create-cat.input';
import { UpdateCatInput } from './dto/update-cat.input';

@Injectable()
export class CatsService {
    constructor(@InjectRepository(Cat) private catsRepo: Repository<Cat>) {}

    findAll() { return this.catsRepo.find(); }
    findOne(id: number) { return this.catsRepo.findOneBy({ id: Number(id) }); }
    create(input: CreateCatInput) {
        return this.catsRepo.save(this.catsRepo.create(input));
    }
    async update(id: number, input: Partial<UpdateCatInput>) {
        const cat = await this.findOne(id);
        if (!cat) return undefined;
        Object.assign(cat, input);
        return this.catsRepo.save(cat);
    }
    async remove(id: number) {
        await this.catsRepo.delete(Number(id));
        return true;
    }
}