import { MigrationInterface, QueryRunner } from "typeorm";

export class AddAuditLog1789019983632 implements MigrationInterface {
    name = 'AddAuditLog1789019983632'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`audit_log\` (\`id\` int NOT NULL AUTO_INCREMENT, \`action\` varchar(255) NOT NULL, \`entityName\` varchar(255) NOT NULL, \`entityId\` varchar(255) NOT NULL, \`payload\` json NOT NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE \`audit_log\``);
    }

}
