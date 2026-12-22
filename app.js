// app.js
const express = require("express");
const productRoutes = require("./routes/productRoutes");
const AppError = require("./utils/AppError");
const errorHandler = require("./middleware/errorHandler");

const app = express();
app.use(express.json());

app.use("/products", productRoutes);
// Mount your user and cart routes here

// Unknown routes
app.use((req, res, next) => next(new AppError("Route not found", 404)));

// Must be registered last
app.use(errorHandler);

app.listen(3000, () => console.log("Server running on port 3000"));
