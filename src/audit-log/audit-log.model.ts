import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@ObjectType()
@Entity()
export class AuditLog {
    @Field(() => ID)
    @PrimaryGeneratedColumn()
    id: number;

    @Field()
    @Column()
    action: string;

    @Field()
    @Column()
    entityName: string;

    @Field()
    @Column()
    entityId: string;

    @Field()
    @Column('json')
    payload: string;

    @Field()
    @CreateDateColumn()
    createdAt: Date;
}