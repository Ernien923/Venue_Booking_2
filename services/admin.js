require("dotenv").config();
const { dataSource } = require("../db/data-source");
const {
  isStringValid,
  isPasswordValid,
  isEmailValid,
  isUUIDValid,
} = require("../utils/validate");
const { appError } = require("../utils/appError");

const adminService = {
  // 1. 調整使用者身分 / 啟用停用
  userAdjust: async (userId, role, is_active) => {
    // 檢查 UUID 是否符合格式
    if (!isUUIDValid(userId)) throw appError(400, "UUID 不符合格式");

    // 檢查欄位是否填寫完整
    if (
      (role === undefined && is_active === undefined) ||
      !["member", "staff"].includes(role) ||
      typeof is_active !== "boolean"
    )
      throw appError(400, "欄位未填寫完整或填寫錯誤");

    // 確認使用者是否存在
    const userRepo = dataSource.getRepository("User");
    const user = await userRepo.findOneBy({ id: userId });
    if (!user) throw appError(404, "使用者不存在");

    // 將使用者身分調整為場地管理者
    // 1. role 如果是 admin 不能更改
    if (user.role === "admin") throw appError(403, "無法更改權限");

    // 2. 檢查是否已經為場地管理者
    if (user.role === "staff" && role === "staff")
      throw appError(400, "使用者已經是場地管理者");

    // 3. 更改身分 / 是否啟用
    await userRepo.update({ id: userId }, { role, is_active });
    return { name: user.name, role, is_active };
  },

  // 2. 新增場地
  createVenue: async (name, description, category, staff_id, is_active) => {
    // 檢查欄位是否填寫完整
    if (
      !isStringValid(name) ||
      !isStringValid(description) ||
      !isStringValid(category) ||
      !staff_id
    )
      throw appError(400, "至少需填入場地名稱及場地管理員ID");

    // 檢查 UUID 是否符合格式
    if (!isUUIDValid(staff_id)) throw appError(400, "UUID 不符合格式");

    // 場地是否啟用 格式檢查
    if (typeof is_active !== "boolean")
      throw appError(400, "場地啟用狀態需填布林值");

    // 檢查 staff_id 是否具 staff 身分
    const userRepo = dataSource.getRepository("User");
    const user = await userRepo.findOneBy({ id: staff_id });
    if (!user) throw appError(400, "使用者不存在");
    if (user.role !== "staff") throw appError(400, "使用者不是場地管理員");

    // 檢查場地名稱是否已經使用過
    const venueRepo = dataSource.getRepository("Venue");
    const venueExist = await venueRepo.findOneBy({ name });
    if (venueExist) throw appError(400, "場地名稱已經存在");

    // 新增場地寫入資料庫
    const newVenue = {
      name,
      description,
      category,
      staff_id,
      is_active,
    };
    const venue = await venueRepo.save(newVenue);
    return venue;
  },

  // 3. 編輯場地
  updateVenue: async (
    venueId,
    name,
    description,
    category,
    staff_id,
    is_active,
  ) => {
    // 檢查欄位是否填寫完整
    if (
      !isStringValid(name) ||
      !isStringValid(description) ||
      !isStringValid(category) ||
      !staff_id
    )
      throw appError(400, "至少需填入場地名稱及場地管理員ID");

    // 檢查 UUID 是否符合格式
    if (!isUUIDValid(staff_id) || !isUUIDValid(venueId))
      throw appError(400, "UUID 不符合格式");

    // 場地是否啟用 格式檢查
    if (typeof is_active !== "boolean")
      throw appError(400, "場地啟用狀態需填布林值");

    // 檢查 staff_id 是否具 staff 身分
    const userRepo = dataSource.getRepository("User");
    const user = await userRepo.findOneBy({ id: staff_id });
    if (!user) throw appError(400, "使用者不存在");
    if (user.role !== "staff") throw appError(400, "使用者不是場地管理員");

    // 撈出要更改的場地
    const venueRepo = dataSource.getRepository("Venue");
    const venueExist = await venueRepo.findOneBy({ id: venueId });
    if (!venueExist) throw appError(400, "該場地不存在");

    // 更新場地寫入資料庫
    const newVenue = {
      id: venueId,
      name,
      description,
      category,
      staff_id,
      is_active,
    };
    const venue = await venueRepo.save(newVenue);
    return {
      name: venue.name,
      description: venue.description,
      category: venue.category,
      staff_id: venue.staff_id,
      is_active: venue.is_active,
    };
  },
};

module.exports = adminService;
