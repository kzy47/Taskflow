const express = require("express");
const router = express.Router();
const db = require("../db");

// GET /users/:id
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      `SELECT id, name, email
       FROM users
       WHERE id = $1`,
      [id]
    );

    if (!result.rows[0]) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /users?q=ar
router.get("/", async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json([]);

    const result = await db.query(
      `SELECT id, name, email
       FROM users
       WHERE name ILIKE $1 OR email ILIKE $1
       ORDER BY name ASC
       LIMIT 10`,
      [`%${q}%`]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;