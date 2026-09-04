import { Field, InputType, Int } from '@nestjs/graphql';
import { IsNotEmpty, IsString, IsInt, Min } from 'class-validator';

@InputType()
export class CreateCatInput {
    @Field() @IsNotEmpty() @IsString() name: string;
    @Field(() => Int) @IsNotEmpty() @IsInt() @Min(0) age: number;
    @Field() @IsNotEmpty() @IsString() breed: string;
}