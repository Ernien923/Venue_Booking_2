const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "User",
  tableName: "users",
  columns: {
    id: { type: "uuid", primary: true, generated: "uuid" },
    name: { type: "varchar", length: 100, nullable: false },
    email: { type: "varchar", length: 255, nullable: false, unique: true },
    password_hash: { type: "varchar", length: 255, nullable: false },
    role: { type: "varchar", length: 20, nullable: false, default: "member" },
    is_active: { type: "boolean", default: true },
    created_at: { type: "timestamptz", createDate: true },
    updated_at: { type: "timestamptz", updateDate: true },
  },
  checks: [
    {
      name: "check_users_role",
      expression: `"role" IN ('member', 'staff', 'admin')`,
    },
  ],
});
