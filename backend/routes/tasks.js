const express = require("express");
const router = express.Router();
const db = require("../db");

// GET /tasks?user_id=&status=&category_id=&q=&sort=due_asc|due_desc|created_desc
router.get("/", async (req, res) => {
  try {
    const { user_id, status, category_id, q, sort } = req.query;

    if (!user_id) {
      return res.status(400).json({ message: "user_id is required" });
    }

    const where = ["t.user_id = $1"];
    const values = [user_id];
    let idx = 2;

    if (status) {
      where.push(`t.status = $${idx++}`);
      values.push(status);
    }

    if (category_id) {
      where.push(`t.category_id = $${idx++}`);
      values.push(category_id);
    }

    if (q) {
      where.push(`(t.title ILIKE $${idx} OR t.description ILIKE $${idx})`);
      values.push(`%${q}%`);
      idx++;
    }

    let orderBy = "t.created_at DESC";
    if (sort === "due_asc") orderBy = "t.due_date ASC NULLS LAST";
    if (sort === "due_desc") orderBy = "t.due_date DESC NULLS LAST";
    if (sort === "created_desc") orderBy = "t.created_at DESC";

    const sql = `
      SELECT
        t.*,
        COALESCE(
          json_agg(
            json_build_object(
              'id', u.id,
              'name', u.name,
              'email', u.email
            )
          ) FILTER (WHERE u.id IS NOT NULL),
          '[]'
        ) AS assignees
      FROM tasks t
      LEFT JOIN task_assignees ta
        ON ta.task_id = t.id
       AND ta.invite_status = 'accepted'
      LEFT JOIN users u
        ON u.id = ta.assignee_user_id
      WHERE ${where.join(" AND ")}
      GROUP BY t.id
      ORDER BY ${orderBy};
    `;

    const result = await db.query(sql, values);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /tasks
router.post("/", async (req, res) => {
  try {
    const { user_id, category_id, title, description, status, due_date } = req.body;

    if (!user_id || !title) {
      return res.status(400).json({ message: "user_id and title are required" });
    }

    const result = await db.query(
      `
      INSERT INTO tasks (user_id, category_id, title, description, status, due_date)
      VALUES ($1, $2, $3, $4, COALESCE($5, 'pending'), $6)
      RETURNING *
      `,
      [
        user_id,
        category_id || null,
        title,
        description || null,
        status || null,
        due_date || null,
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH /tasks/:id
router.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status, due_date, category_id } = req.body;

    const result = await db.query(
      `
      UPDATE tasks
      SET title = COALESCE($1, title),
          description = COALESCE($2, description),
          status = COALESCE($3, status),
          due_date = COALESCE($4, due_date),
          category_id = COALESCE($5, category_id)
      WHERE id = $6
      RETURNING *
      `,
      [
        title || null,
        description || null,
        status || null,
        due_date || null,
        category_id || null,
        id,
      ]
    );

    if (!result.rows[0]) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /tasks/:id
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM tasks WHERE id = $1", [id]);

    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;