/**
 * @typedef {import('typeorm').MigrationInterface} MigrationInterface
 * @typedef {import('typeorm').QueryRunner} QueryRunner
 */

/**
 * @class
 * @implements {MigrationInterface}
 */
module.exports = class Auto1788846936373 {
    name = 'Auto1788846936373'

    /**
     * @param {QueryRunner} queryRunner
     */
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "venues" DROP CONSTRAINT "FK_a7301d16e71b0e97b62cae29110"`);
        await queryRunner.query(`ALTER TABLE "venues" ADD CONSTRAINT "UQ_bb28c67fad9c46fac68d84a8aef" UNIQUE ("name")`);
        await queryRunner.query(`ALTER TABLE "venues" DROP CONSTRAINT "REL_a7301d16e71b0e97b62cae2911"`);
        await queryRunner.query(`ALTER TABLE "venue_rules" DROP CONSTRAINT "FK_56cd1f3cabaec5eaf6f709c709a"`);
        await queryRunner.query(`ALTER TABLE "venue_rules" DROP CONSTRAINT "REL_56cd1f3cabaec5eaf6f709c709"`);
        await queryRunner.query(`ALTER TABLE "venues" ADD CONSTRAINT "FK_a7301d16e71b0e97b62cae29110" FOREIGN KEY ("staff_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "venue_rules" ADD CONSTRAINT "FK_56cd1f3cabaec5eaf6f709c709a" FOREIGN KEY ("staff_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    /**
     * @param {QueryRunner} queryRunner
     */
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "venue_rules" DROP CONSTRAINT "FK_56cd1f3cabaec5eaf6f709c709a"`);
        await queryRunner.query(`ALTER TABLE "venues" DROP CONSTRAINT "FK_a7301d16e71b0e97b62cae29110"`);
        await queryRunner.query(`ALTER TABLE "venue_rules" ADD CONSTRAINT "REL_56cd1f3cabaec5eaf6f709c709" UNIQUE ("staff_id")`);
        await queryRunner.query(`ALTER TABLE "venue_rules" ADD CONSTRAINT "FK_56cd1f3cabaec5eaf6f709c709a" FOREIGN KEY ("staff_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "venues" ADD CONSTRAINT "REL_a7301d16e71b0e97b62cae2911" UNIQUE ("staff_id")`);
        await queryRunner.query(`ALTER TABLE "venues" DROP CONSTRAINT "UQ_bb28c67fad9c46fac68d84a8aef"`);
        await queryRunner.query(`ALTER TABLE "venues" ADD CONSTRAINT "FK_a7301d16e71b0e97b62cae29110" FOREIGN KEY ("staff_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }
}
