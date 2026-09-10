import { Resolver, Query, Mutation, Args, ID, Int } from '@nestjs/graphql';
import { CatsService } from './cats.service';
import { Cat } from './cat.model';
import { CreateCatInput } from './dto/create-cat.input';
import { UpdateCatInput } from './dto/update-cat.input';
import { CatsPage } from './cats-page.model';

@Resolver(() => Cat)
export class CatsResolver {
  constructor(private catsService: CatsService) {}

  @Query(() => CatsPage)
  cats(
    @Args('skip', { type: () => Int, nullable: true }) skip?: number,
    @Args('take', { type: () => Int, nullable: true }) take?: number,
    @Args('search', { type: () => String, nullable: true }) search?: string,
  ) {
    return this.catsService.findAll({ skip, take, search });
  }

  @Query(() => Cat, { nullable: true })
  cat(@Args('id', { type: () => ID }) id: number) {
    return this.catsService.findOne(id);
  }

  @Mutation(() => Cat)
  createCat(@Args('input') input: CreateCatInput) {
    return this.catsService.create(input);
  }

  @Mutation(() => Cat)
  updateCat(
    @Args('id', { type: () => ID }) id: number,
    @Args('input') input: UpdateCatInput,
  ) {
    return this.catsService.update(id, input);
  }

  @Mutation(() => Boolean)
  removeCat(@Args('id', { type: () => ID }) id: number) {
    return this.catsService.remove(id);
  }
}
