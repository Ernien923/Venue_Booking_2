const { dataSource } = require("../db/data-source");
const { appError } = require("../utils/appError");

const isAdmin = async (req, res, next) => {
  const { role } = req.user;
  if (role !== "admin") throw appError(400, "無此權限");
  next();
};

module.exports = isAdmin;
