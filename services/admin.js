require("dotenv").config();
const { dataSource } = require("../db/data-source");
const {
  isStringValid,
  isPasswordValid,
  isEmailValid,
  isUUIDValid,
} = require("../utils/validate");
const { appError } = require("../utils/appError");

const adminService = {};

module.exports = adminService;
