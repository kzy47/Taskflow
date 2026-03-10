const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// routes
app.use("/tasks", require("./routes/tasks"));
app.use("/categories", require("./routes/categories"));
app.use("/dashboard", require("./routes/dashboard"));
app.use("/assignees", require("./routes/assignees"));
app.use("/users", require("./routes/users"));

app.get("/", (req, res) => {
  res.send("Backend API running");
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
