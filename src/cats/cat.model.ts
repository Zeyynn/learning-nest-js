import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@ObjectType()
@Entity()
export class Cat {
    @Field(() => ID) @PrimaryGeneratedColumn() id : number;
    @Field() @Column() name : string;
    @Field(() => Int) @Column() age : number;
    @Field() @Column() breed : string;
}