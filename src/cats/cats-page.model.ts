import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Cat } from './cat.model';

@ObjectType()
export class CatsPage {
    @Field(() => [Cat])
    items: Cat[];

    @Field(() => Int)
    total: number;
}