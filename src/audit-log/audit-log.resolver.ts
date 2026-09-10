import { Resolver, Query } from '@nestjs/graphql';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from './audit-log.model';

@Resolver(() => AuditLog)
export class AuditLogResolver {
  constructor(
    @InjectRepository(AuditLog) private auditLogRepo: Repository<AuditLog>,
  ) {}

  @Query(() => [AuditLog])
  auditLogs() {
    return this.auditLogRepo.find({ order: { createdAt: 'DESC' } });
  }
}
