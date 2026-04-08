const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// REGISTER
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
    [name, email, hash],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json("User Registered ✅");
    }
  );
});

// LOGIN
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
    if (result.length === 0)
      return res.status(400).json("User not found");

    const user = result[0];

    const match = await bcrypt.compare(password, user.password_hash);

    if (!match)
      return res.status(400).json("Wrong password");

    const token = jwt.sign({ id: user.id }, "secretkey");

    res.json({ token });
  });
});

module.exports = router;