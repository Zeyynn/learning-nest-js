import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class UpdateCatInput {
    @Field({ nullable : true }) name: string;
    @Field(() => Int, { nullable : true }) age: number;
    @Field({ nullable : true }) breed: string;
}