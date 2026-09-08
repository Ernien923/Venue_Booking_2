const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { dataSource } = require("./db/data-source");

const app = express();
app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use("/user", require("./routes/user"));
app.use("/admin", require("./routes/admin"));

// 404 路由
app.use((req, res) => {
  res.status(404).json({ status: "failed", message: "無此路由" });
});

// error middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || err.status || 500;
  res.status(statusCode).json({
    status: statusCode >= 500 ? "error" : "failed",
    message: err.message || "伺服器錯誤",
  });
});

// 啟動
dataSource
  .initialize()
  .then(() => {
    app.listen(8080, () => {
      console.log(`Server is running on port 8080`);
    });
  })
  .catch((error) => {
    console.error(`連線失敗 ${error.message}`);
    process.exit(1);
  });
