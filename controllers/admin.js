const adminService = require("../services/admin");

const adminController = {
  // 1. 調整使用者身分 / 啟用停用
  userAdjust: async (req, res, next) => {
    const { userId } = req.params;
    const { role, is_active } = req.body;
    const user = await adminService.userAdjust(userId, role, is_active);
    res.status(200).json({ status: "success", data: user });
  },

  // 2. 新增場地
  createVenue: async (req, res, next) => {
    const { name, description, category, staff_id, is_active } = req.body;
    const venue = await adminService.createVenue(
      name,
      description,
      category,
      staff_id,
      is_active,
    );
    res.status(201).json({ status: "success", data: venue });
  },
};

module.exports = adminController;
