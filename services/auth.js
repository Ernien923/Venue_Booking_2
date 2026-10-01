require("dotenv").config();
const { dataSource } = require("../db/data-source");
const {
  isStringValid,
  isPasswordValid,
  isEmailValid,
  isUUIDValid,
} = require("../utils/validate");
const { appError } = require("../utils/appError");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const authService = {
  // 使用者註冊
  register: async (name, email, password, role) => {
    if (
      !isStringValid(name) ||
      !isStringValid(email) ||
      !isStringValid(password)
    )
      throw appError(400, "欄位請填寫完全");
    const userRepo = dataSource.getRepository("User");

    // 檢查信箱格式
    if (!isEmailValid(email)) throw appError(400, "信箱格式錯誤");

    // 檢查密碼格式
    const pwdError =
      "密碼不符合規則，需要包含英文數字大小寫，最短8個字，最長16個字";
    if (!isPasswordValid(password)) throw appError(400, pwdError);

    // 將信箱轉小寫
    const regularEmail = email.trim().toLowerCase();

    // 檢查信箱是否重複
    const exist = await userRepo.findOneBy({ email: regularEmail });
    if (exist) throw appError(409, "信箱已經註冊");

    // 密碼做雜湊
    const password_hash = await bcrypt.hash(password, 10);

    // 資料寫入
    const newUser = {
      name,
      email: regularEmail,
      password_hash,
      role,
    };

    const user = await userRepo.save(newUser);
    return {
      id: user.id,
      name: user.name,
    };
  },

  // 使用者登入
  login: async (email, password) => {
    if (!isStringValid(email) || !isStringValid(password))
      throw appError(400, "欄位請填寫完全");
    const userRepo = dataSource.getRepository("User");

    // 將信箱轉小寫
    const regularEmail = email.trim().toLowerCase();

    // 檢查信箱是否存在
    const user = await userRepo.findOneBy({ email: regularEmail });
    if (!user) throw appError(400, "使用者不存在或密碼錯誤");

    // 檢查密碼是否正確
    const hashPassword = user.password_hash;
    const compareResult = await bcrypt.compare(password, hashPassword);
    if (!compareResult) throw appError(400, "使用者不存在或密碼錯誤");

    // 驗證通過 access token 簽發
    const accessSecret = process.env.JWT_SECRET;
    const accessToken = jwt.sign(
      { id: user.id, role: user.role },
      accessSecret,
      {
        expiresIn: "15m",
      },
    );

    const accessTokenOption = {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
    };

    // 驗證通過 refresh token 簽發
    const refreshSecret = process.env.REFRESH_SECRET;
    const refreshToken = jwt.sign(
      { id: user.id, role: user.role },
      refreshSecret,
      {
        expiresIn: "30m",
      },
    );

    const refreshTokenOption = {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 30 * 60 * 1000,
    };

    // 將 refresh token 存入資料表

    // 1. 取得當下時間
    const now = new Date();

    // 2. 計算過期時間
    const refreshExpires = new Date(
      now.getTime() + refreshTokenOption.maxAge,
    ).toISOString();

    // 3. 寫入資料表
    const refreshRepo = dataSource.getRepository("RefreshToken");
    const hashRefreshToken = await bcrypt.hash(refreshToken, 10);
    const refreshData = {
      user_id: user.id,
      token_hash: hashRefreshToken,
      expires_at: refreshExpires,
    };
    const refresh = await refreshRepo.save(refreshData);

    return {
      accessToken,
      refreshToken,
      accessTokenOption,
      refreshTokenOption,
      user,
    };
  },

  // 使用者預約場地
  createBooking: async (user_id, venue_id, time_range, status) => {
    if (
      !isStringValid(user_id) ||
      !isStringValid(venue_id) ||
      !isStringValid(time_range) ||
      !isStringValid(status)
    )
      throw appError(400, "欄位請填寫完全");

    // 檢查 UUID 是否符合格式
    if (!isUUIDValid(user_id) || !isUUIDValid(venue_id))
      throw appError(400, "UUID 不符合格式");

    // 檢查 status 是否為有效字串
    if (
      ["pending", "confirmed", "completed", "cancelled", "no_show"].includes(
        status,
      )
    )
      throw appError(400, "狀態欄位填寫錯誤");

    // 查詢場地是否存在
    const venueRepo = dataSource.getRepository("Venue");
    const venue = await venueRepo.findOneBy({ id: venue_id });
    if (!venue) throw appError(400, "該場地不存在");
  },
};

module.exports = authService;
