const { Router } = require("express");
const ClientRouter = require("../routes/client.route");
const Currency_typeRouter = require("../routes/currency_type.route");
const StatusRouter = require("../routes/status.route");
const AdminRouter = require("./admin.route");
const OrderRouter = require("./order.route");
const OperationRouter = require("./operation.route");
const AuthRouter = require("./auth.route");

const SmartRouter = require("../routes/smartQuery.route");

const router = Router();

router.use("/client", ClientRouter);
router.use("/currency_type", Currency_typeRouter);
router.use("/status", StatusRouter);
router.use("/admin", AdminRouter);
router.use("/order", OrderRouter);
router.use("/operation", OperationRouter);
router.use("/auth", AuthRouter);

router.use("/smartqueries", SmartRouter);

module.exports = router;
