import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css"
const AddCourse = () => {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ name: "", code: "", department: "" });

  // Fetch all courses
  const fetchCourses = async () => {
    const res = await axios.get("http://localhost:5000/api/courses");
    setCourses(res.data);
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add course
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.code || !form.department) {
      alert("Please fill all fields");
      return;
    }
    await axios.post("http://localhost:5000/api/courses", form);
    alert("✅ Course Added!");
    setForm({ name: "", code: "", department: "" });
    fetchCourses();
  };

  // Delete course
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/courses/${id}`);
    fetchCourses();
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Add New Course</h2>

      <form className="card p-3 mb-4" onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Course Name"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Course Code"
              name="code"
              value={form.code}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Department"
              name="department"
              value={form.department}
              onChange={handleChange}
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary">
          Add Course
        </button>
      </form>

      <h3>📚 All Courses</h3>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Course Name</th>
            <th>Code</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course._id}>
              <td>{course.name}</td>
              <td>{course.code}</td>
              <td>{course.department}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(course._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AddCourse;
