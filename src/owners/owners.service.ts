import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Owner } from './owner.model';
import { CreateOwnerInput } from './dto/create-owner.input';
import { UpdateOwnerInput } from './dto/update-owner.input';

@Injectable()
export class OwnersService {
  constructor(@InjectRepository(Owner) private ownersRepo: Repository<Owner>) {}

  findAll() {
    return this.ownersRepo.find();
  }

  findOne(id: number) {
    return this.ownersRepo.findOneBy({ id: Number(id) });
  }

  create(input: CreateOwnerInput) {
    return this.ownersRepo.save(this.ownersRepo.create(input));
  }

  async update(id: number, input: Partial<UpdateOwnerInput>) {
    const owner = await this.findOne(id);
    if (!owner) throw new NotFoundException(`Owner ${id} not found`);
    Object.assign(owner, input);
    return this.ownersRepo.save(owner);
  }

  async remove(id: number) {
    const result = await this.ownersRepo.delete(Number(id));
    if (!result.affected) throw new NotFoundException(`Owner ${id} not found`);
    return true;
  }
}
