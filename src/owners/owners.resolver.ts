import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { OwnersService } from './owners.service';
import { Owner } from './owner.model';
import { CreateOwnerInput } from './dto/create-owner.input';
import { UpdateOwnerInput } from './dto/update-owner.input';

@Resolver(() => Owner)
export class OwnersResolver {
  constructor(private ownersService: OwnersService) {}

  @Query(() => [Owner])
  owners() {
    return this.ownersService.findAll();
  }

  @Query(() => Owner, { nullable: true })
  owner(@Args('id', { type: () => ID }) id: number) {
    return this.ownersService.findOne(id);
  }

  @Mutation(() => Owner)
  createOwner(@Args('input') input: CreateOwnerInput) {
    return this.ownersService.create(input);
  }

  @Mutation(() => Owner)
  updateOwner(
    @Args('id', { type: () => ID }) id: number,
    @Args('input') input: UpdateOwnerInput,
  ) {
    return this.ownersService.update(id, input);
  }

  @Mutation(() => Boolean)
  removeOwner(@Args('id', { type: () => ID }) id: number) {
    return this.ownersService.remove(id);
  }
}
