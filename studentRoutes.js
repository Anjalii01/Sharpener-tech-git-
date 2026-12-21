const express = require("express");
const router = express.Router();

const students = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" }
];

// GET /students
router.get("/", (req, res) => {
  res.send(`Students: ${students.map((s) => s.name).join(", ")}`);
});

// GET /students/:id
router.get("/:id", (req, res) => {
  const student = students.find((s) => s.id === parseInt(req.params.id));
  if (!student) {
    return res.send("Student not found");
  }
  res.send(`Student: ${student.name}`);
});

module.exports = router;
