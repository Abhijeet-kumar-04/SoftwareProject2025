const express = require("express");
const router = express.Router();
const auth = require("../controllers/auth.controller");
const authMw = require("../middleware/auth.middleware");

router.post("/signup", auth.signup);
router.post("/login", auth.login);
router.post("/logout", auth.logout);
router.get("/me", authMw, auth.me);

module.exports = router;