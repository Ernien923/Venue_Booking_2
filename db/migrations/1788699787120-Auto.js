/**
 * @typedef {import('typeorm').MigrationInterface} MigrationInterface
 * @typedef {import('typeorm').QueryRunner} QueryRunner
 */

/**
 * @class
 * @implements {MigrationInterface}
 */
module.exports = class Auto1788699787120 {
    name = 'Auto1788699787120'

    /**
     * @param {QueryRunner} queryRunner
     */
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE "venue_rules" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(150) NOT NULL, "description" text NOT NULL, "category" character varying(50) NOT NULL, "staff_id" uuid NOT NULL, "auto_confirm" boolean NOT NULL DEFAULT false, "is_active" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "REL_56cd1f3cabaec5eaf6f709c709" UNIQUE ("staff_id"), CONSTRAINT "PK_2bca241c6ac5b908312e1f02442" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "venue_rules" ADD CONSTRAINT "FK_56cd1f3cabaec5eaf6f709c709a" FOREIGN KEY ("staff_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    /**
     * @param {QueryRunner} queryRunner
     */
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "venue_rules" DROP CONSTRAINT "FK_56cd1f3cabaec5eaf6f709c709a"`);
        await queryRunner.query(`DROP TABLE "venue_rules"`);
    }
}
