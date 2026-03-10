const express = require("express");
const router = express.Router();
const db = require("../db");

// GET /categories?user_id=...
router.get("/", async (req, res) => {
  try {
    const { user_id } = req.query;

    if (!user_id) {
      return res.status(400).json({ message: "user_id is required" });
    }

    const result = await db.query(
      `
      SELECT *
      FROM categories
      WHERE user_id=$1
      ORDER BY name ASC
      `,
      [user_id]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /categories
router.post("/", async (req, res) => {
  try {
    const { user_id, name } = req.body;

    if (!user_id || !name) {
      return res
        .status(400)
        .json({ message: "user_id and name are required" });
    }

    const result = await db.query(
      `
      INSERT INTO categories (user_id, name)
      VALUES ($1,$2)
      RETURNING *
      `,
      [user_id, name]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;