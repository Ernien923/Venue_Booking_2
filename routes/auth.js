const router = require("express").Router();
const authController = require("../controllers/auth");

router.post("/register", authController.register);
router.post("/login", authController.logIn);
// router.post("/refresh");

module.exports = router;
