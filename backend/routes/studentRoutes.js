import express from "express";
import Student from "../models/studentModel.js";

const router = express.Router();

// Get all students
router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// Add student
router.post("/", async (req, res) => {
  const student = await Student.create(req.body);
  res.json(student);
});

// Delete student
router.delete("/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

export default router;
