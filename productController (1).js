// controllers/productController.js
// Handles requests and responses only.
const productService = require("../services/productService");

const getAllProducts = (req, res) => {
  try {
    res.status(200).json(productService.getAllProducts());
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const getProductById = (req, res) => {
  try {
    const product = productService.getProductById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getAllProducts, getProductById };
