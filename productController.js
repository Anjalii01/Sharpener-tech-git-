// GET /products
const getAllProducts = (req, res) => {
  res.send("Fetching all products");
};

// POST /products
const addProduct = (req, res) => {
  res.send("Adding a new product");
};

// GET /products/:id
const getProductById = (req, res) => {
  res.send(`Fetching product with ID: ${req.params.id}`);
};

module.exports = {
  getAllProducts,
  addProduct,
  getProductById
};
