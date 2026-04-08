const express = require("express");
const router = express.Router();
const db = require("../db");
const auth = require("../middleware/authMiddleware");

// CREATE
router.post("/", auth, (req, res) => {
  const { title, description } = req.body;

  db.query(
    "INSERT INTO projects (title, description, user_id) VALUES (?, ?, ?)",
    [title, description, req.user.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json("Created ✅");
    }
  );
});

// READ
router.get("/", auth, (req, res) => {
  db.query("SELECT * FROM projects", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// UPDATE
router.put("/:id", auth, (req, res) => {
  const { title } = req.body;

  db.query(
    "UPDATE projects SET title=? WHERE id=?",
    [title, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json("Updated ✅");
    }
  );
});

// DELETE
router.delete("/:id", auth, (req, res) => {
  db.query("DELETE FROM projects WHERE id=?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json("Deleted ✅");
  });
});

module.exports = router;