const { Router } = require("express");
const { createViewPage } = require("../helpers/create.view.page");

const router = Router();

router.get("/", (req, res) => {
  res.render(
    createViewPage("index", 
    {
      title: "Asosiy sahifa",
      isHome: true,
    })
  );
});

router.get("/oper", (req, res) => {
  res.render(
    createViewPage("oper", 
    {
      title: "Operation sahifa",
      isOper: true,
    })
  );
});
router.get("/admin", (req, res) => {
  res.render(
    createViewPage("admin", 
    {
      title: "Admin sahifa",
      isAdmin: true,
    })
  );
});
router.get("/login", (req, res) => {
  res.render(
    createViewPage("login", 
    {
      title: "LOgin sahifa",
      isLogin: true,
    })
  );
});

router.get("/order", (req, res) => {
  res.render(
    createViewPage("order", 
    {
      title: "Order sahifa",
      isOrder: true,
    })
  );
});



module.exports = router;
