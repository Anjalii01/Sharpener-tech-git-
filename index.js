const express = require("express");
const studentRoutes = require("./studentRoutes");
const courseRoutes = require("./courseRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to the Student & Course Portal API!");
});

// Modular routers
app.use("/students", studentRoutes);
app.use("/courses", courseRoutes);

// Custom 404 handler (must come after all other routes)
app.use((req, res) => {
  res.status(404).send("Page not found");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
