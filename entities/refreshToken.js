const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "RefreshToken",
  tableName: "refresh_tokens",
  columns: {
    id: { type: "uuid", primary: true, generated: "uuid" },
    user_id: { type: "uuid" },
    token_hash: { type: "varchar", length: 255 },
    is_revoked: { type: "boolean", default: false },
    replaced_by: { type: "uuid", nullable: true },
    user_agent: { type: "text", nullable: true },
    expires_at: { type: "timestamptz" },
    created_at: { type: "timestamptz", createDate: true },
    revoked_at: { type: "timestamptz", nullable: true },
  },
});
