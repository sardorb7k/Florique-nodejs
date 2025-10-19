const sequelize = require("../config/db");
const User = require("./user")(sequelize);
const Profile = require("./profile")(sequelize);
const Product = require("./product")(sequelize);
const Order = require("./order")(sequelize);

// Associations
User.hasOne(Profile, {
  foreignKey: "userId",
  as: "profile",
});
Profile.belongsTo(User, { foreignKey: "userId", as: "user" });
Order.belongsTo(Product, {
  foreignKey: "productId",
  as: "product",
});
Product.hasMany(Order, {
  foreignKey: "productId",
  as: "orders",
});

module.exports = { sequelize, User, Profile, Product, Order };
