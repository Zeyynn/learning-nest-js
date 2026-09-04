import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Cat } from '../cats/cat.model';

@ObjectType()
@Entity()
export class Owner {
    @Field(() => ID)
    @PrimaryGeneratedColumn()
    id: number;

    @Field()
    @Column()
    name: string;

    @Field(() => [Cat], { nullable: true})
    @OneToMany(() => Cat, (cat) => cat.owner)
    cats: Cat[];
}