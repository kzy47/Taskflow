const express = require("express");
const router = express.Router();
const db = require("../db");

// GET /assignees?task_id
router.get("/", async (req, res) => {
  try {
    const { task_id } = req.query;

    if (!task_id) {
      return res.status(400).json({ message: "task_id required" });
    }

    const result = await db.query(
      `
      SELECT
        ta.task_id,
        ta.assignee_user_id,
        ta.invite_status,
        u.name,
        u.email
      FROM task_assignees ta
      JOIN users u ON u.id = ta.assignee_user_id
      WHERE ta.task_id = $1
      ORDER BY u.name ASC
      `,
      [task_id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("GET /assignees error:", err);
    res.status(500).json({ message: err.message });
  }
});

// GET /assignees/pending?user_id
router.get("/pending", async (req, res) => {
  try {
    const { user_id } = req.query;

    if (!user_id) {
      return res.status(400).json({ message: "user_id required" });
    }

    const result = await db.query(
      `
      SELECT
        ta.task_id,
        ta.assignee_user_id,
        ta.invite_status,
        t.title,
        t.description,
        t.status,
        t.due_date,
        t.created_at,
        c.name AS category_name
      FROM task_assignees ta
      JOIN tasks t ON t.id = ta.task_id
      LEFT JOIN categories c ON c.id = t.category_id
      WHERE ta.assignee_user_id = $1
        AND ta.invite_status = 'pending'
      ORDER BY t.created_at DESC
      `,
      [user_id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("GET /assignees/pending error:", err);
    res.status(500).json({ message: err.message });
  }
});

// POST /assignees
router.post("/", async (req, res) => {
  try {
    const { task_id, assignee_user_id } = req.body;

    console.log("POST /assignees body:", req.body);

    if (!task_id || !assignee_user_id) {
      return res
        .status(400)
        .json({ message: "task_id and assignee_user_id required" });
    }

    const result = await db.query(
      `
      INSERT INTO task_assignees (task_id, assignee_user_id, invite_status)
      VALUES ($1, $2, 'pending')
      ON CONFLICT (task_id, assignee_user_id) DO NOTHING
      RETURNING *
      `,
      [task_id, assignee_user_id]
    );

    console.log("POST /assignees inserted:", result.rows);

    res.json(result.rows[0] || { message: "already invited" });
  } catch (err) {
    console.error("POST /assignees error:", err);
    res.status(500).json({ message: err.message });
  }
});

// PATCH /assignees/accept
router.patch("/accept", async (req, res) => {
  try {
    const { task_id, assignee_user_id } = req.body;

    if (!task_id || !assignee_user_id) {
      return res
        .status(400)
        .json({ message: "task_id and assignee_user_id required" });
    }

    // update invite status
    await db.query(
      `
      UPDATE task_assignees
      SET invite_status = 'accepted'
      WHERE task_id = $1 AND assignee_user_id = $2
      `,
      [task_id, assignee_user_id]
    );

    // change task status to in_progress if accepted
    const task = await db.query(
      `
      UPDATE tasks
      SET status = 'in_progress'
      WHERE id = $1
      RETURNING *
      `,
      [task_id]
    );

    res.json(task.rows[0]);

  } catch (err) {
    console.error("Accept invite error:", err);
    res.status(500).json({ message: err.message });
  }
});

// PATCH /assignees/reject
router.patch("/reject", async (req, res) => {
  try {
    const { task_id, assignee_user_id } = req.body;

    if (!task_id || !assignee_user_id) {
      return res
        .status(400)
        .json({ message: "task_id and assignee_user_id required" });
    }

    const result = await db.query(
      `
      UPDATE task_assignees
      SET invite_status = 'rejected'
      WHERE task_id = $1 AND assignee_user_id = $2
      RETURNING *
      `,
      [task_id, assignee_user_id]
    );

    if (!result.rows[0]) {
      return res.status(404).json({ message: "Invitation not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("PATCH /assignees/reject error:", err);
    res.status(500).json({ message: err.message });
  }
});

// DELETE /assignees/:task_id/:user_id
router.delete("/:task_id/:user_id", async (req, res) => {
  try {
    const { task_id, user_id } = req.params;

    await db.query(
      `
      DELETE FROM task_assignees
      WHERE task_id = $1 AND assignee_user_id = $2
      `,
      [task_id, user_id]
    );

    res.json({ message: "assignee removed" });
  } catch (err) {
    console.error("DELETE /assignees error:", err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;