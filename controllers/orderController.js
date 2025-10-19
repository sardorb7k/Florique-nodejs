const { Order, Product } = require("../models");

exports.showForm = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.productId);
    if (!product) return res.status(404).render("404", { title: "Not Found" });

    res.render("new-order", {
      title: "New Order",
      product,
      form: {},
      error: null,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// Create order
exports.createOrder = async (req, res) => {
  try {
    const { fio, region, phone } = req.body;
    const { productId } = req.params;

    const product = await Product.findByPk(productId);
    if (!product) return res.status(404).render("404", { title: "Not Found" });

    if (product.stock <= 0) {
      return res.render("new-order", {
        title: "Place Order",
        product,
        error: "Product is out of stock",
        form: req.body,
      });
    }

    // Create order with status pending
    await Order.create({
      fio,
      region,
      phone,
      productId,
      status: "pending",
      price: product.price,
    });

    // 🔽 Decrease stock only when pending
    await product.decrement("stock", { by: 1 });

    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// Mark sold
exports.markSold = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).render("404", { title: "Not Found" });

    if (order.status === "sold" || order.status === "cancelled")
      return res.redirect("/");

    // ✅ Sold does NOT change stock
    await order.update({ status: "sold" });
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// Cancel order
exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).render("404", { title: "Not Found" });

    if (order.status !== "cancelled") {
      const product = await Product.findByPk(order.productId);
      if (product) {
        // 🔼 Increase stock back when cancelled
        await product.increment("stock", { by: 1 });
      }
      await order.update({ status: "cancelled" });
    }

    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// Show edit form
exports.showEditForm = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: { model: Product, as: "product", attributes: ["title"] },
    });
    if (!order) return res.status(404).render("404", { title: "Not Found" });

    const products = await Product.findAll();

    res.render("edit-order", {
      title: "Edit Order",
      order,
      products,
      error: null,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// Handle edit submission
exports.updateOrder = async (req, res) => {
  try {
    const { fio, region, phone, productId } = req.body;
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).render("404", { title: "Not Found" });

    // If product changes
    if (productId !== order.productId) {
      const oldProduct = await Product.findByPk(order.productId);
      const newProduct = await Product.findByPk(productId);

      if (!newProduct || newProduct.stock <= 0) {
        return res.render("edit-order", {
          order,
          products: await Product.findAll(),
          error: "Selected product is not available",
        });
      }

      // Increase stock of old product
      if (oldProduct) {
        await oldProduct.increment("stock", { by: 1 });
      }

      // Decrease stock of new product
      await newProduct.decrement("stock", { by: 1 });
    }

    await order.update({ fio, region, phone, productId });
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};
