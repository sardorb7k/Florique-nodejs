const express = require("express");
const router = express.Router();
const { ensureAuth } = require("../middlewares/auth");
const productController = require("../controllers/productController");
const upload = require("../middlewares/upload");

router.get("/new", ensureAuth, productController.showNewForm);
router.post(
  "/new",
  ensureAuth,
  upload.single("image"),
  productController.create
);
router.post("/:id/delete", ensureAuth, productController.deleteProduct);

router.get("/:id/edit", ensureAuth, productController.showEditForm);
router.post(
  "/:id/edit",
  ensureAuth,
  upload.single("image"),
  productController.updateProduct
);

module.exports = router;
