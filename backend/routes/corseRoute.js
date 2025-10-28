// backend/routes/courseRoutes.js
const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

// ➕ Add Course
router.post("/", async (req, res) => {
  try {
    console.log('hello');
    
    const { name, code, department } = req.body;

    if (!name || !code || !department) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newCourse = new Course({ name, code, department });
    await newCourse.save();

    res.status(201).json({ message: "Course added successfully", course: newCourse });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// 📜 Get All Courses
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
