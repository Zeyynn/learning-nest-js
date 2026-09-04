import { Field, InputType, Int } from '@nestjs/graphql';
import { IsInt, IsString, Min, IsOptional } from 'class-validator';

@InputType()
export class UpdateCatInput {
    @Field({ nullable : true }) @IsOptional() @IsString() name: string;
    @Field(() => Int, { nullable : true }) @IsOptional() @IsInt() @Min(0) age: number;
    @Field({ nullable : true }) @IsOptional() @IsString() breed: string;
}