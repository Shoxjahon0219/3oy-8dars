const { Router } = require("express");
const {
  Aqilliy_sorov,
  Aqilliy_sorov2,
  Aqilliy_sorov3,
  Aqilliy_sorov4,
} = require("../controllers/smartQuery.conrtoller");

const router = Router();

router.get("/aqilliy1", Aqilliy_sorov);
router.post("/aqilliy2", Aqilliy_sorov2);
router.get("/aqilliy3", Aqilliy_sorov3);
router.get("/aqilliy4", Aqilliy_sorov4);

module.exports = router;
