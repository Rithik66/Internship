import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import Course from "./models/Course.js";

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect MongoDB
connectDB();

// ✅ CREATE - Add new course
app.post("/api/courses", async (req, res) => {
  try {
    const { name, code, department } = req.body;
    if (!name || !code || !department)
      return res.status(400).json({ message: "All fields are required" });

    const newCourse = new Course({ name, code, department });
    await newCourse.save();
    res.status(201).json({ message: "Course added successfully", course: newCourse });
  } catch (error) {
    res.status(500).json({ message: "Error adding course", error: error.message });
  }
});

// ✅ READ - Get all courses
app.get("/api/courses", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

// ✅ UPDATE - Edit a course
app.put("/api/courses/:id", async (req, res) => {
  const updated = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// ✅ DELETE - Remove a course
app.delete("/api/courses/:id", async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ message: "Course deleted" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

