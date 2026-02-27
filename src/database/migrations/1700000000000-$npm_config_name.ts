import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitSchema1700000000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);

    await queryRunner.query(`
      CREATE TABLE "Ingredients" (
        "Id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        "Name" VARCHAR(255) NOT NULL UNIQUE,
        "Unit" VARCHAR(50) NOT NULL,
        "StockQuantity" DECIMAL(10, 2) NOT NULL DEFAULT 0,
        "CreatedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        "UpdatedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        "DeletedAt" TIMESTAMP WITH TIME ZONE,
        "CreatedBy" UUID,
        "UpdatedBy" UUID,
        "DeletedBy" UUID
      )
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_Ingredients_Name" ON "Ingredients" ("Name")
    `);

    await queryRunner.query(`
      CREATE TABLE "Dishes" (
        "Id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        "Name" VARCHAR(255) NOT NULL,
        "Description" TEXT,
        "Price" DECIMAL(12, 2) NOT NULL,
        "CreatedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        "UpdatedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        "DeletedAt" TIMESTAMP WITH TIME ZONE,
        "CreatedBy" UUID,
        "UpdatedBy" UUID,
        "DeletedBy" UUID
      )
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_Dishes_Name" ON "Dishes" ("Name")
    `);

    await queryRunner.query(`
      CREATE TABLE "RecipeItems" (
        "Id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        "DishId" UUID NOT NULL REFERENCES "Dishes"("Id") ON DELETE CASCADE,
        "IngredientId" UUID NOT NULL REFERENCES "Ingredients"("Id"),
        "QuantityRequired" DECIMAL(10, 2) NOT NULL,
        "CreatedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        "UpdatedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        "DeletedAt" TIMESTAMP WITH TIME ZONE,
        "CreatedBy" UUID,
        "UpdatedBy" UUID,
        "DeletedBy" UUID,
        UNIQUE("DishId", "IngredientId")
      )
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_RecipeItems_DishId" ON "RecipeItems" ("DishId")
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_RecipeItems_IngredientId" ON "RecipeItems" ("IngredientId")
    `);

    await queryRunner.query(`
      CREATE TYPE order_status AS ENUM ('confirmed', 'cancelled')
    `);

    await queryRunner.query(`
      CREATE TABLE "Orders" (
        "Id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        "Status" order_status NOT NULL DEFAULT 'confirmed',
        "TotalPrice" DECIMAL(12, 2) NOT NULL,
        "Note" TEXT,
        "CreatedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        "UpdatedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        "DeletedAt" TIMESTAMP WITH TIME ZONE,
        "CreatedBy" UUID,
        "UpdatedBy" UUID,
        "DeletedBy" UUID
      )
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_Orders_Status" ON "Orders" ("Status")
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_Orders_CreatedAt" ON "Orders" ("CreatedAt" DESC)
    `);

    await queryRunner.query(`
      CREATE TABLE "OrderItems" (
        "Id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        "OrderId" UUID NOT NULL REFERENCES "Orders"("Id") ON DELETE CASCADE,
        "DishId" UUID NOT NULL REFERENCES "Dishes"("Id"),
        "Quantity" INTEGER NOT NULL,
        "UnitPrice" DECIMAL(12, 2) NOT NULL,
        "CreatedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        "UpdatedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        "DeletedAt" TIMESTAMP WITH TIME ZONE,
        "CreatedBy" UUID,
        "UpdatedBy" UUID,
        "DeletedBy" UUID
      )
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_OrderItems_OrderId" ON "OrderItems" ("OrderId")
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_OrderItems_DishId" ON "OrderItems" ("DishId")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "OrderItems"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "Orders"`);
    await queryRunner.query(`DROP TYPE IF EXISTS order_status`);
    await queryRunner.query(`DROP TABLE IF EXISTS "RecipeItems"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "Dishes"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "Ingredients"`);
    await queryRunner.query(`DROP EXTENSION IF EXISTS "uuid-ossp"`);
  }
}