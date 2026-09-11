const { dataSource } = require("../db/data-source");
const userService = require("../services/user");

const userController = {
  getAllUsers: async (req, res, next) => {
    const userRepo = dataSource.getRepository("User");
    const user = await userRepo.find();
    res.status(200).json({ status: "success", data: user });
  },

  // 使用者註冊
  signUp: async (req, res, next) => {
    try {
      const { name, email, password } = req.body;
      const role = "member";
      const user = await userService.signUp(name, email, password, role);
      res.status(201).json({ status: "success", data: { user } });
    } catch (error) {
      next(error);
    }
  },

  // 使用者登入
  signIn: async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const { token, tokenOption, user } = await userService.signIn(
        email,
        password,
      );
      res.cookie("token", token, tokenOption);
      res.status(200).json({
        status: "success",
        data: { token, user: { name: user.name, role: user.role } },
      });
    } catch (error) {
      next(error);
    }
  },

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

module.exports = userController;
