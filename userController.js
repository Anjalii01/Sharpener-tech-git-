// GET /users
const getAllUsers = (req, res) => {
  res.send("Fetching all users");
};

// POST /users
const addUser = (req, res) => {
  res.send("Adding a new user");
};

// GET /users/:id
const getUserById = (req, res) => {
  res.send(`Fetching user with ID: ${req.params.id}`);
};

module.exports = {
  getAllUsers,
  addUser,
  getUserById
};
