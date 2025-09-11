const { Router } = require("express");
const {
  GetOneAdmin,
  CreateAdmin,
  GetAllAdmin,
  UpdateAdmin,
  DeleteAdmin,
} = require("../controllers/admin.controller");
const selfGuard = require("../middlewares/guards/self.guard");
const authGuard = require("../middlewares/guards/auth.guard");
const creatorGuard = require("../middlewares/guards/creator.guard");

const router = Router();

router.post("/", authGuard, creatorGuard, CreateAdmin);
router.get("/", authGuard, creatorGuard, GetAllAdmin);
router.get("/:id", authGuard, selfGuard, GetOneAdmin);
router.patch("/:id", authGuard, selfGuard, UpdateAdmin);
router.delete("/:id", authGuard, selfGuard, DeleteAdmin);

module.exports = router;
