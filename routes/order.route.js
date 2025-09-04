const { Router } = require("express");
const {
  GetOneOrder,
  CreateOrder,
  GetAllOrder,
  UpdateOrder,
  DeleteOrder,
  Aqqqilliy_sorov,
} = require("../controllers/order.controller");

const router = Router();

router.post("/", CreateOrder);
router.get("/", GetAllOrder);
router.get("/:id", GetOneOrder);
router.patch("/:id", UpdateOrder);
router.delete("/:id", DeleteOrder);

module.exports = router;
