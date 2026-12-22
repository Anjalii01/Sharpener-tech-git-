// controllers/productController.js
const productService = require("../services/productService");
const AppError = require("../utils/AppError");

const getAllProducts = (req, res) => {
  res.status(200).json(productService.getAllProducts());
};

const getProductById = (req, res) => {
  const product = productService.getProductById(req.params.id);
  if (!product) throw new AppError("Product not found", 404);
  res.status(200).json(product);
};

module.exports = { getAllProducts, getProductById };
