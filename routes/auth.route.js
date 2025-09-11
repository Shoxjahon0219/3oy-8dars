const { Router } = require("express");

const {
  login,
  logout,
  refreshToken,
} = require("../controllers/auth.controller");

const router = Router();

router.post("/login", login);
router.post("/logout", logout);
router.post("/refresh", refreshToken);

module.exports = router;
