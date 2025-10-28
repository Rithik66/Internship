// backend/models/Course.js
// const mongoose = require("mongoose");

// const courseSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   code: { type: String, required: true, unique: true },
//   department: { type: String, required: true },
// });

// module.exports = mongoose.model("course", courseSchema);

import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  department: { type: String, required: true },
});

const Course = mongoose.model("Course", courseSchema);

export default Course;
