require("dotenv").config();
const express = require("express");
const path = require("path");
const session = require("express-session");
const SequelizeStore = require("connect-session-sequelize")(session.Store);
const expressLayouts = require("express-ejs-layouts");
const { sequelize, Order } = require("./models");
const authRouter = require("./routes/auth");
const orderRouter = require("./routes/order");
const profileRouter = require("./routes/profile");
const { ensureAuth } = require("./middlewares/auth");
const productRouter = require("./routes/product");
const { Product } = require("./models");
const { showDashboard } = require("./controllers/dashboardController");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(expressLayouts);
app.set("layout", "layout");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

const sessionStore = new SequelizeStore({ db: sequelize });

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 24 * 60 * 60 * 1000 },
  })
);

(async () => {
  await sequelize.authenticate();
  await sessionStore.sync();
  await sequelize.sync({ alter: true });
})();

app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  next();
});

// routes
app.get("/", ensureAuth, showDashboard);

app.use("/", authRouter);
app.use("/profile", profileRouter);
app.use("/products", productRouter);
app.use("/orders", orderRouter);

app.use((req, res) => {
  res.status(404).render("404", { title: "404 Not Found" });
});

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
