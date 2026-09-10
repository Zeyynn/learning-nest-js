import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './review.model';
import { CreateReviewInput } from './dto/create-review.input';

@Injectable()
export class ReviewsService {
    constructor(@InjectRepository(Review) private reviewsRepo: Repository<Review>) {}

    findAll() {
        return this.reviewsRepo.find();
    }

    findByCat(catId: number) {
        return this.reviewsRepo.find({ where: { catId: Number(catId) } });
    }

    create(input: CreateReviewInput) {
        return this.reviewsRepo.save(this.reviewsRepo.create(input));
    }

    async remove(id: number) {
        const result = await this.reviewsRepo.delete(Number(id));
        if (!result.affected) throw new NotFoundException(`Review ${id} not found`);
        return true;
    }
}