const router = require("express").Router();
const isAuth = require("../middlewares/isAuth");
const isAdmin = require("../middlewares/isAdmin");
const adminController = require("../controllers/admin");

router.put("/user/:userId", isAuth, isAdmin, adminController.userAdjust);
router.post("/venue", isAuth, isAdmin, adminController.createVenue);

module.exports = router;
