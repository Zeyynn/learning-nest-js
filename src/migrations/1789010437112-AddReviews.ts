import { MigrationInterface, QueryRunner } from "typeorm";

export class AddReviews1789010437112 implements MigrationInterface {
    name = 'AddReviews1789010437112'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`review\` (\`id\` int NOT NULL AUTO_INCREMENT, \`rating\` int NOT NULL, \`comment\` varchar(255) NULL, \`catId\` int NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`review\` ADD CONSTRAINT \`FK_9ddbf2b728f3ad8426feabb4c76\` FOREIGN KEY (\`catId\`) REFERENCES \`cat\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`review\` DROP FOREIGN KEY \`FK_9ddbf2b728f3ad8426feabb4c76\``);
        await queryRunner.query(`DROP TABLE \`review\``);
    }

}
