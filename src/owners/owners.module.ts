import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Owner } from './owner.model';
import { OwnersResolver } from './owners.resolver';
import { OwnersService } from './owners.service';

@Module({
  imports: [TypeOrmModule.forFeature([Owner])],
  providers: [OwnersResolver, OwnersService],
})
export class OwnersModule {}
