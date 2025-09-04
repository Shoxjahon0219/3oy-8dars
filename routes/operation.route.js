const { Router } = require("express");
const {
  GetOneOperation,
  CreateOperation,
  GetAllOperation,
  UpdateOperation,
  DeleteOperation,
} = require("../controllers/operation.controller");

const router = Router();

router.post("/", CreateOperation);
router.get("/", GetAllOperation);
router.get("/:id", GetOneOperation);
router.patch("/:id", UpdateOperation);
router.delete("/:id", DeleteOperation);

module.exports = router;
