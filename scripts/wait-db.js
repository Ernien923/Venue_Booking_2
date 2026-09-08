require("dotenv").config();
const { Client } = require("pg");

const config = {
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5487,
  user: process.env.DB_USER || "venue",
  password: process.env.DB_PASSWORD || "venue1234",
  database: process.env.DB_DATABASE || "venue_booking",
};

const main = async () => {
  process.stdout.write("等資料庫就緒");
  let okCount = 0;
  for (let i = 0; i < 40; i++) {
    const c = new Client(config);
    try {
      await c.connect();
      await c.query("Select 1");
      await c.end();
      okCount++;

      // Postgre 第一次初始化會「先開門再重啟一次」——連續兩次成功才算真的就緒
      if (okCount >= 2) {
        console.log(" ✅");
        return;
      }
      await new Promise((r) => setTimeout(r, 1000));
    } catch (error) {
      okCount = 0;
      await c.end().catch(() => {});
      process.stdout.write(".");
      await new Promise((r) => setTimeout(r, 1500));
    }
  }

  console.error(
    "\n⛔ 資料庫一直無法就緒 — 跑 docker compose logs postgres 看看發生什麼事",
  );
  process.exit(1);
};

main();
