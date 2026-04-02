const express = require("express");
const path = require("path");
require("dotenv").config();

const notesRouter = require("./routes/notes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/api/notes", notesRouter);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "AWS Notes App is running!" });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
