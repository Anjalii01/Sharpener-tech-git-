const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/api/products", (req, res) => {
  res.sendFile(path.join(__dirname, "VIEW", "products.html"));
});

app.post("/api/products", (req, res) => {
  const { productName } = req.body || {};

  if (!productName) {
    return res.status(400).json({ message: "Product name is required" });
  }

  console.log("Product received:", req.body);
  res.status(201).json({ productName });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
