const express = require("express");
const router = express.Router();
const db = require("../db");

// GET /dashboard/summary?user_id=...
router.get("/summary", async (req, res) => {
  try {
    const { user_id } = req.query;
    if (!user_id) return res.status(400).json({ message: "user_id is required" });

    const result = await db.query(
      `
      SELECT
        COUNT(*)::int AS total,
        COUNT(*) FILTER (WHERE status='pending')::int AS pending,
        COUNT(*) FILTER (WHERE status='in_progress')::int AS in_progress,
        COUNT(*) FILTER (WHERE status='completed')::int AS completed,
        COUNT(*) FILTER (
          WHERE due_date IS NOT NULL
            AND due_date < NOW()
            AND status <> 'completed'
        )::int AS overdue
      FROM tasks
      WHERE user_id = $1
      `,
      [user_id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;