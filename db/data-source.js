require("dotenv").config();
const { DataSource } = require("typeorm");

// Entities 匯入 (資料表 Schema)
const User = require("../entities/user");
const Venue = require("../entities/venue");
const VenueRule = require("../entities/venueRule");
const Booking = require("../entities/booking");
const RefreshToken = require("../entities/refreshToken");

const dataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5488,
  username: process.env.DB_USER || "venue",
  password: process.env.DB_PASSWORD || "venue1234",
  database: process.env.DB_DATABASE || "venue_booking2",
  poolSize: 10,

  // synchronize 固定為 false，將 ORM 自動同步結構關閉，避免它動到正式資料；變更結構一律用 Migration
  synchronize: false,

  connectTimeoutMS: 5000,

  entities: [User, Venue, VenueRule, Booking, RefreshToken],
  migrations: ["db/migrations/*.js"],
});

module.exports = {
  dataSource,
};
