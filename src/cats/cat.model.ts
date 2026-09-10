import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Owner } from '../owners/owner.model';

@ObjectType()
@Entity()
export class Cat {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column()
  name: string;

  @Field(() => Int)
  @Column()
  age: number;

  @Field()
  @Column()
  breed: string;

  @Field(() => Int, { nullable: true })
  @Column({ nullable: true })
  ownerId: number;

  @Field(() => Owner, { nullable: true })
  @ManyToOne(() => Owner, (owner) => owner.cats, { nullable: true })
  @JoinColumn({ name: 'ownerId' })
  owner: Owner;
}
