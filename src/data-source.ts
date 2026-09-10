import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { Cat } from './cats/cat.model';
import { Owner } from './owners/owner.model';
import { Review } from './reviews/review.model';
import { AuditLog } from './audit-log/audit-log.model';

config();

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [Cat, Owner, Review, AuditLog],
  migrations: ['src/migrations/*.ts'],
  synchronize: false,
});
