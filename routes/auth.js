const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { ensureAuth } = require("../middlewares/auth");

// Protect register route
router.get("/register", (req, res) => {
  const { key } = req.query;
  if (!key || key !== process.env.ADMIN_REGISTER_KEY)
    return res.status(404).render("404", { title: "404 Not Found" });
  authController.showRegister(req, res);
});

router.post("/register", (req, res) => {
  const { key } = req.query;
  if (key !== process.env.ADMIN_REGISTER_KEY)
    return res.status(404).render("404", { title: "404 Not Found" });
  authController.register(req, res);
});

router.get("/login", authController.showLogin);
router.post("/login", authController.login);

router.post("/logout", ensureAuth, authController.logout);

module.exports = router;
