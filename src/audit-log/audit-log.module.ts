import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuditLog } from './audit-log.model';
import { AuditLogSubscriber } from './audit-log.subscriber';
import { AuditLogResolver } from './audit-log.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([AuditLog])],
  providers: [AuditLogSubscriber, AuditLogResolver],
})
export class AuditLogModule {}
