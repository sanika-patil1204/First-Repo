const express = require("express");
const router = express.Router();
const multer = require("multer");
const db = require("../db/connection");
const { uploadToS3 } = require("../s3/upload");

// Store uploads in memory before sending to S3
const upload = multer({ storage: multer.memoryStorage() });

// GET /api/notes — fetch all notes
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM notes ORDER BY created_at DESC");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

// POST /api/notes — create a new note
router.post("/", async (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: "Title and content are required" });
  }
  try {
    const [result] = await db.query(
      "INSERT INTO notes (title, content) VALUES (?, ?)",
      [title, content]
    );
    const [rows] = await db.query("SELECT * FROM notes WHERE id = ?", [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create note" });
  }
});

// PUT /api/notes/:id — update a note
router.put("/:id", async (req, res) => {
  const { title, content } = req.body;
  try {
    await db.query("UPDATE notes SET title = ?, content = ? WHERE id = ?", [
      title,
      content,
      req.params.id,
    ]);
    const [rows] = await db.query("SELECT * FROM notes WHERE id = ?", [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update note" });
  }
});

// DELETE /api/notes/:id — delete a note
router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM notes WHERE id = ?", [req.params.id]);
    res.json({ message: "Note deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete note" });
  }
});

// POST /api/notes/:id/image — upload image to S3 and link to note
router.post("/:id/image", upload.single("image"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No image file provided" });
  try {
    const imageUrl = await uploadToS3(
      req.file.buffer,
      req.file.originalname,
      req.file.mimetype
    );
    await db.query("UPDATE notes SET image_url = ? WHERE id = ?", [
      imageUrl,
      req.params.id,
    ]);
    res.json({ imageUrl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to upload image" });
  }
});

module.exports = router;
