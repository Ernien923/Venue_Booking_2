const { dataSource } = require("../db/data-source");
const authService = require("../services/auth");

const authController = {
  // 使用者註冊
  register: async (req, res, next) => {
    try {
      const { name, email, password } = req.body;
      const role = "member";
      const user = await authService.register(name, email, password, role);
      res.status(201).json({ status: "success", data: { user } });
    } catch (error) {
      next(error);
    }
  },

  // 使用者登入
  logIn: async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const {
        accessToken,
        refreshToken,
        accessTokenOption,
        refreshTokenOption,
        user,
      } = await authService.login(email, password);

      // access token 寫入 cookie
      res.cookie("accesstoken", accessToken, accessTokenOption);

      // refresh token 寫入 cookie
      res.cookie("refreshtoken", refreshToken, refreshTokenOption);

      res.status(200).json({
        status: "success",
        data: {
          accessToken,
          refreshToken,
          user: { name: user.name, role: user.role },
        },
      });
    } catch (error) {
      next(error);
    }
  },

  // 使用者

  // 使用者預約場地
  createBooking: async (req, res, next) => {
    try {
      const { venue_id, time_range, status } = req.body;
      const { id } = req.user;
      const booking = await userService.createBooking(
        id,
        venue_id,
        time_range,
        status,
      );
      res.status(201).json({ status: "success", data: booking });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = authController;
