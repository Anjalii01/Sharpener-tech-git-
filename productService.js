// services/productService.js
// Business logic and data access only: no req or res here.

// Sample data. Replace with your own data source or model.
const products = [
  { id: 1, name: "Laptop", price: 55000 },
  { id: 2, name: "Headphones", price: 2000 },
  { id: 3, name: "Keyboard", price: 1500 },
];

const getAllProducts = () => products;

const getProductById = (id) => products.find((p) => p.id === Number(id));

module.exports = { getAllProducts, getProductById };
