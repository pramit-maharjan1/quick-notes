const express = require("express");
const router = express.Router();
const Note = require("../models/Note");
const authMiddleware = require("../middleware/authMiddleware");

// GET NOTES (only user's notes)
router.get("/", authMiddleware, async (req, res) => {
  const notes = await Note.find({ user: req.user.id });
  res.json(notes);
});

// CREATE NOTE
router.post("/", authMiddleware, async (req, res) => {
  const { title, content } = req.body;

  const note = await Note.create({
    title,
    content,
    user: req.user.id,
  });

  res.json(note);
});

// DELETE
router.delete("/:id", authMiddleware, async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// UPDATE
router.put("/:id", authMiddleware, async (req, res) => {
  const updated = await Note.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

module.exports = router;