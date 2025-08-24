const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();
const User = require("../models/user");

const SECRET = "supersecret"; // Replace with env variable

// Login: { username, role }
router.post("/login", (req, res) => {
  const { username, role } = req.body;
  if (!username || !role) {
    return res.status(400).json({ error: "Username and role required" });
  }

  const user = User.addUser(username, role);
  const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: "1h" });

  res.json({ token, user });
});

module.exports = router;
