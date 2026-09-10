import { MigrationInterface, QueryRunner } from "typeorm";

export class AuditLogPayloadAsText1789021215817 implements MigrationInterface {
    name = 'AuditLogPayloadAsText1789021215817'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`audit_log\` DROP COLUMN \`payload\``);
        await queryRunner.query(`ALTER TABLE \`audit_log\` ADD \`payload\` text NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`audit_log\` DROP COLUMN \`payload\``);
        await queryRunner.query(`ALTER TABLE \`audit_log\` ADD \`payload\` json NOT NULL`);
    }
}
