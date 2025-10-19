const fs = require("fs");
const path = require("path");
const { Product } = require("../models");

exports.create = async (req, res) => {
  try {
    const { title, description, price, stock } = req.body;
    const image = req.file ? "/uploads/" + req.file.filename : null;

    if (!title || !image || !description || !price || !stock) {
      return res.render("new-product", {
        title: "Add Product",
        error: "All fields are required",
        form: req.body,
      });
    }

    await Product.create({ title, image, description, price, stock });
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.render("new-product", {
      title: "Add Product",
      error: "Server error",
      form: req.body,
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { title, description, price, stock } = req.body;
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).render("404", { title: "Not Found" });

    let image = product.image;

    if (req.file) {
      // Delete previous image
      if (product.image) {
        const oldImagePath = path.join(__dirname, "../public", product.image);
        if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
      }
      image = "/uploads/" + req.file.filename;
    }

    await product.update({ title, image, description, price, stock });
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

exports.showNewForm = (req, res) => {
  res.render("new-product", { title: "Add Product", error: null, form: {} });
};

exports.showEditForm = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).render("404", { title: "Not Found" });

    res.render("edit-product", {
      title: "Edit Product",
      product,
      error: null,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).render("404", { title: "Not Found" });

    // Delete image file
    if (product.image) {
      const imagePath = path.join(__dirname, "../public", product.image);
      if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    }

    // Delete from DB
    await product.destroy();
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};
