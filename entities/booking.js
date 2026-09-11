const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Booking",
  tableName: "bookings",
  columns: {
    id: { type: "uuid", primary: true, generated: "uuid" },
    user_id: { type: "uuid" },
    venue_id: { type: "uuid" },
    time_range: { type: "tsrange" },
    status: { type: "varchar", length: 20, default: "pending" },
    created_at: { type: "timestamptz", createDate: true },
    cancelled_at: { type: "timestamptz", nullable: true },
    cancel_reason: { type: "text", nullable: true },
  },
  checks: [
    {
      name: "check_bookings_status",
      expression: `"status" IN ('pending', 'confirmed', 'completed', 'cancelled', 'no_show')`,
    },
  ],
  relations: {
    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: { name: "user_id" },
    },
    venue: {
      type: "many-to-one",
      target: "Venue",
      joinColumn: { name: "venue_id" },
    },
  },
});
