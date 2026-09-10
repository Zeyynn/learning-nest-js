import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Cat } from '../cats/cat.model';

@ObjectType()
@Entity()
export class Review {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field(() => Int)
  @Column()
  rating: number;

  @Field({ nullable: true })
  @Column({ nullable: true })
  comment: string;

  @Field(() => Int)
  @Column()
  catId: number;

  @Field(() => Cat, { nullable: true })
  @ManyToOne(() => Cat)
  @JoinColumn({ name: 'catId' })
  cat: Cat;
}
