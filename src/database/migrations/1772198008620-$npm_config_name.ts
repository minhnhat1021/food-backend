import { MigrationInterface, QueryRunner } from "typeorm";

export class AddOrderCode1772198008620 implements MigrationInterface {
    name = 'AddOrderCode1772198008620'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Orders" ADD "Code" character varying`);
        await queryRunner.query(`ALTER TABLE "Orders" ADD CONSTRAINT "UQ_Orders_Code" UNIQUE ("Code")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Orders" DROP CONSTRAINT "UQ_Orders_Code"`);
        await queryRunner.query(`ALTER TABLE "Orders" DROP COLUMN "Code"`);
    }
}