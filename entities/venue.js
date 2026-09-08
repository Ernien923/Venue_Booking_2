const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Venue",
  tableName: "venues",
  columns: {
    id: { type: "uuid", primary: true, generated: "uuid" },
    name: { type: "varchar", length: 150, unique: true, nullable: false },
    description: { type: "text" },
    category: { type: "varchar", length: 50 },
    staff_id: { type: "uuid", nullable: false },
    auto_confirm: { type: "boolean", default: false },
    is_active: { type: "boolean", default: true },
    created_at: { type: "timestamptz", createDate: true },
    updated_at: { type: "timestamptz", updateDate: true },
  },
  relations: {
    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: { name: "staff_id" },
    },
  },
});
