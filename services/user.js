require("dotenv").config();
const { dataSource } = require("../db/data-source");
const {
  isStringValid,
  isPasswordValid,
  isEmailValid,
} = require("../utils/validate");
const { appError } = require("../utils/appError");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userService = {
  signUp: async (name, email, password, role) => {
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

    // 檢查信箱是否重複
    const Exist = await userRepo.findOneBy({ email });
    if (Exist) throw appError(409, "信箱已經註冊");

    // 密碼做雜湊
    const password_hash = await bcrypt.hash(password, 10);

    // 資料寫入
    const newUser = {
      name,
      email,
      password_hash,
      role,
    };

    const user = await userRepo.save(newUser);
    return {
      id: user.id,
      name: user.name,
    };
  },

  signIn: async (email, password) => {
    if (!isStringValid(email) || !isStringValid(password))
      throw appError(400, "欄位請填寫完全");
    const userRepo = dataSource.getRepository("User");

    // 檢查信箱格式
    if (!isEmailValid(email)) throw appError(400, "信箱格式錯誤");

    // 檢查密碼格式
    const pwdError =
      "密碼不符合規則，需要包含英文數字大小寫，最短8個字，最長16個字";
    if (!isPasswordValid(password)) throw appError(400, pwdError);

    // 檢查信箱是否存在
    const user = await userRepo.findOneBy({ email });
    if (!user) throw appError(400, "使用者不存在或密碼錯誤");

    // 檢查密碼是否正確
    const hashPassword = user.password_hash;
    const compareResult = await bcrypt.compare(password, hashPassword);
    if (!compareResult) throw appError(400, "使用者不存在或密碼錯誤");

    // 驗證通過 token 簽發
    const secret = process.env.JWT_SECRET;
    const token = jwt.sign({ id: user.id, role: user.role }, secret, {
      expiresIn: "15m",
    });

    const tokenOption = {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
    };

    return {
      token,
      tokenOption,
      user,
    };
  },

  createBooking: async () => {},
};

module.exports = userService;
