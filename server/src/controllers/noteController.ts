import { Response } from "express";
import { AuthRequest } from "../middleware/authMiddleware";
import Note from "../models/Note";
import logger from "../utils/logger";

// Create a note
export const createNote = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      res.status(400).json({ message: "Title and content are required" });
      return;
    }

    const note = await Note.create({
      title,
      content,
      user: req.userId,
    });

    res.status(201).json(note);
  } catch (error) {
  logger.error(error);
  res.status(500).json({ message: "Internal server error" });
}
};

// Get all notes belonging to the logged-in user
export const getNotes = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const notes = await Note.find({ user: req.userId }).sort({
      updatedAt: -1,
    });

    res.status(200).json(notes);
  } catch (error) {
  logger.error(error);
  res.status(500).json({ message: "Internal server error" });
}
};

// Get a single note belonging to the logged-in user
export const getNoteById = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.userId,
    });

    if (!note) {
      res.status(404).json({ message: "Note not found" });
      return;
    }

    res.status(200).json(note);
  } catch (error) {
  logger.error(error);
  res.status(500).json({ message: "Internal server error" });
}
};

// Update a note
export const updateNote = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { title, content } = req.body;

    const note = await Note.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId,
      },
      { title, content },
      { new: true, runValidators: true }
    );

    if (!note) {
      res.status(404).json({ message: "Note not found" });
      return;
    }

    res.status(200).json(note);
  } catch (error) {
  logger.error(error);
  res.status(500).json({ message: "Internal server error" });
}
};

// Delete a note
export const deleteNote = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });

    if (!note) {
      res.status(404).json({ message: "Note not found" });
      return;
    }

    res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
  logger.error(error);
  res.status(500).json({ message: "Internal server error" });
}
};