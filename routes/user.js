const router = require("express").Router();
const userController = require("../controllers/users");

router.get("/", userController.getAllUsers);
router.post("/signup", userController.signUp);
router.post("/signin", userController.signIn);

module.exports = router;
