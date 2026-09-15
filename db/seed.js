// 新增管理員帳號用

require("dotenv").config();
const { dataSource } = require("../db/data-source");
const authService = require("../services/auth");

const adminSeed = async () => {
  try {
    await dataSource.initialize();
    console.log("資料庫連線成功");

    const adminInfo = {
      name: process.env.ADMIN_NAME,
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role: "admin",
    };
    const admin = await authService.register(
      adminInfo.name,
      adminInfo.email,
      adminInfo.password,
      adminInfo.role,
    );

    console.log(`管理者已經成功建立: { name: ${admin.name}, id: ${admin.id} }`);
  } catch (error) {
    if (error.status === 409) {
      console.log("管理者已存在，略過建立");
    } else {
      console.error("Seed 執行失敗：", error.message);
      process.exitCode = 1;
    }
  } finally {
    if (dataSource.isInitialized) {
      await dataSource.destroy();
      console.log("資料庫連線已關閉");
    }
  }
};

adminSeed();
