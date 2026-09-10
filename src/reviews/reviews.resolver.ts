import { Resolver, Query, Mutation, Args, ID, Int } from '@nestjs/graphql';
import { ReviewsService } from './reviews.service';
import { Review } from './review.model';
import { CreateReviewInput } from './dto/create-review.input';

@Resolver(() => Review)
export class ReviewsResolver {
    constructor(private reviewsService: ReviewsService) {}

    @Query(() => [Review])
    reviews() {
        return this.reviewsService.findAll();
    }

    @Query(() => [Review])
    reviewsByCat(@Args('catId', { type: () => ID }) catId: number) {
        return this.reviewsService.findByCat(catId);
    }

    @Mutation(() => Review)
    createReview(@Args('input') input: CreateReviewInput) {
        return this.reviewsService.create(input);
    }

    @Mutation(() => Boolean)
    removeReview(@Args('id', { type: () => ID }) id: number) {
        return this.reviewsService.remove(id);
    }
}