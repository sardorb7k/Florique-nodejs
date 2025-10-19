const { Product, Order } = require("../models");

exports.showDashboard = async (req, res) => {
  try {
    // Fetch all products
    const products = await Product.findAll({ order: [["createdAt", "DESC"]] });

    // Fetch all orders with product info
    const ordersRaw = await Order.findAll({
      include: [
        { model: Product, as: "product", attributes: ["title", "price"] },
      ],
      order: [["createdAt", "DESC"]],
    });

    const orders = ordersRaw.map((o) => ({
      id: o.id,
      productName: o.product?.title || "Deleted",
      productPrice: o.product?.price || 0,
      customerName: o.fio,
      phone: o.phone,
      region: o.region, // ✅ added
      status: o.status,
    }));

    // Calculate stats
    const soldOrders = orders.filter((o) => o.status === "sold");
    const totalEarnings = soldOrders.reduce(
      (sum, o) => sum + (Number(o.productPrice) || 0),
      0
    );

    const stats = {
      totalProducts: products.length,
      soldCount: soldOrders.length,
      totalEarnings,
    };

    res.render("index", {
      title: "Florique | Dashboard",
      user: req.session.user,
      stats,
      products,
      orders,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};
