const Note = require("../models/Note");

exports.getNotes = async (req, res) => {
  try {
    const { search, category } = req.query;
    const filter = { userId: req.userId };
    if (category) filter.category = category;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } }
      ];
    }
    const notes = await Note.find(filter).sort({ pinned: -1, updatedAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch notes", error: error.message });
  }
};

exports.createNote = async (req, res) => {
  try {
    const { title, content, tags, category, pinned } = req.body;
    if (!title?.trim()) return res.status(400).json({ message: "Note title is required" });
    const note = await Note.create({ userId: req.userId, title, content, tags, category, pinned });
    res.status(201).json(note);
  } catch (error) {
    res.status(400).json({ message: "Could not create note", error: error.message });
  }
};

exports.updateNote = async (req, res) => {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true, runValidators: true }
    );
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (error) {
    res.status(400).json({ message: "Could not update note", error: error.message });
  }
};

exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json({ message: "Note deleted" });
  } catch (error) {
    res.status(500).json({ message: "Could not delete note", error: error.message });
  }
};
