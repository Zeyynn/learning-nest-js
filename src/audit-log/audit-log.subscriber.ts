import { Injectable } from '@nestjs/common';
import {
  DataSource,
  EntitySubscriberInterface,
  EventSubscriber,
  InsertEvent,
  UpdateEvent,
  RemoveEvent,
} from 'typeorm';
import { AuditLog } from './audit-log.model';

@Injectable()
@EventSubscriber()
export class AuditLogSubscriber implements EntitySubscriberInterface {
  constructor(private dataSource: DataSource) {
    dataSource.subscribers.push(this);
  }

  afterInsert(event: InsertEvent<any>) {
    this.log('INSERT', event);
  }

  afterUpdate(event: UpdateEvent<any>) {
    this.log('UPDATE', event);
  }

  afterRemove(event: RemoveEvent<any>) {
    this.log('REMOVE', event);
  }

  private log(
    action: string,
    event: InsertEvent<any> | UpdateEvent<any> | RemoveEvent<any>,
  ) {
    const entityName = event.metadata.name;
    if (entityName === 'AuditLog') return;

    const entity = (event as any).entity ?? (event as any).databaseEntity;
    const entityId = entity?.id;

    // Use our own connection, not event.manager — the original transaction's
    // queryRunner may already be released by the time this actually runs.
    this.dataSource
      .getRepository(AuditLog)
      .save({
        action,
        entityName,
        entityId: String(entityId ?? ''),
        payload: JSON.stringify(entity ?? {}),
      })
      .catch((err) => {
        console.error('AuditLogSubscriber failed to write log:', err);
      });
  }
}
