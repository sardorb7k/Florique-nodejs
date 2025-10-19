const { Product, Order, User, sequelize, Profile } = require("../models");
const bcrypt = require("bcryptjs");

(async () => {
  try {
    await sequelize.sync({ force: true });
    console.log("✅ Database synced!");

    // --- USER ---
    const hashedPassword = await bcrypt.hash("chris", 10);
    const user = await User.create({
      email: "chris@example.com",
      password: hashedPassword,
    });

    await Profile.create({
      userId: user.id,
      firstName: "Chris",
      lastName: "Hemsworth",
      image: "/chris.webp",
    });

    // --- PRODUCTS ---
    const products = await Product.bulkCreate([
      {
        title: "Tulip Mixed Flowering Garden flowers plants seeds",
        image: "/tulip.webp",
        description:
          "Tulips are vibrant, cup-shaped flowers available in many colors, symbolizing love, appreciation, and happiness.",
        price: 12,
        stock: 10,
      },
      {
        title: "Balls Orange",
        image: "/orange.webp",
        description:
          "Balls Orange is a calendula variety known for large, deep orange blossoms and edible petals. Ideal for cutting gardens.",
        price: 5,
        stock: 4,
      },
      {
        title: "Red Drift Rose Tree 3-4 ft Tall",
        image: "/red.webp",
        description:
          "The Red Drift® Rose Tree is a fantastic choice for adding vibrant color and elegance to your garden or patio, especially at a 3–4 foot height.",
        price: 285,
        stock: 0,
      },
    ]);

    // --- ORDERS ---
    await Order.bulkCreate([
      {
        fio: "Leighton Kramer",
        region: "Fergana",
        phone: "95 689 23 56",
        status: "sold",
        productId: products[1].id,
        price: products[1].price,
      },
      {
        fio: "Olivia Johnson",
        region: "Andijan",
        phone: "5698-5360",
        status: "cancelled",
        productId: products[2].id,
        price: products[2].price,
      },
      {
        fio: "John Doe",
        region: "Tashkent",
        phone: "95 875 36 15",
        status: "sold",
        productId: products[0].id,
        price: products[0].price,
      },
    ]);

    console.log("✅ Seed completed successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
})();
