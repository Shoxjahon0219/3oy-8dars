const { Router } = require("express");
const {
  GetOneClient,
  CreateClient,
  GetAllClient,
  UpdateClient,
  DeleteClient,
} = require("../controllers/client.controller");

const router = Router();

router.post("/", CreateClient);
router.get("/", GetAllClient);
router.get("/:id", GetOneClient);
router.patch("/:id", UpdateClient);
router.delete("/:id", DeleteClient);

module.exports = router;
