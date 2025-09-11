const { Router } = require("express");
const {
  GetOneOperation,
  CreateOperation,
  GetAllOperation,
  UpdateOperation,
  DeleteOperation,
} = require("../controllers/operation.controller");
const authGuard = require("../middlewares/guards/auth.guard");
const selfGuard = require("../middlewares/guards/self.guard");
const roleGuard = require("../middlewares/guards/role.guard");

const router = Router();

router.post("/", CreateOperation);
router.get("/", GetAllOperation);
router.get("/:id", GetOneOperation);
router.patch("/:id", UpdateOperation);
router.delete("/:id", DeleteOperation);

module.exports = router;
