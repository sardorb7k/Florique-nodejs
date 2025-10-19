const router = require("express").Router();
const orderController = require("../controllers/orderController");

router.get("/new/:productId", orderController.showForm);
router.post("/new/:productId", orderController.createOrder);
router.post("/:id/sold", orderController.markSold);
router.post("/:id/cancel", orderController.cancelOrder);
router.get("/:id/edit", orderController.showEditForm);
router.post("/:id/edit", orderController.updateOrder);

module.exports = router;
