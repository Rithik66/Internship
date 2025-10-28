import React, { useState } from "react";
// import {  NavLink } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";



{/* <li className="nav-item mb-2">
  <NavLink to="/add-course" className="nav-link text-white">
    ➕ Add Course
  </NavLink>
</li> */}
// const Navbar = () => (
//   <nav className="navbar navbar-light bg-light px-3">
//     <span className="navbar-brand mb-0 h1">Admin Panel</span>
//   </nav>
// );

const AdminAddCourse = () => {
  const [course, setCourse] = useState({
    name: "",
    code: "",
    department: "",
  });

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!course.name || !course.code || !course.department) {
      alert("⚠️ Please fill all fields");
      return;
    }

    alert(`✅ Course Added: 
Name: ${course.name}, 
Code: ${course.code}, 
Department: ${course.department}`);

    setCourse({ name: "", code: "", department: "" }); // Reset form
  };

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-grow-1">
        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <div className="p-4">
          <div className="card shadow p-4">
            <h2 className="mb-4">Add New Course</h2>
            <form onSubmit={handleSubmit}>
              {/* Course Name */}
              <div className="mb-3">
                <label className="form-label">Course Name</label>
                <input
                  type="text"
                  name="name"
                  value={course.name}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter course name"
                />
              </div>

              {/* Course Code */}
              <div className="mb-3">
                <label className="form-label">Course Code</label>
                <input
                  type="text"
                  name="code"
                  value={course.code}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Ex: CSE101"
                />
              </div>

              {/* Department */}
              <div className="mb-3">
                <label className="form-label">Department</label>
                <select
                  name="department"
                  value={course.department}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="">-- Select Department --</option>
                  <option value="CSE">💻 CSE</option>
                  <option value="ECE">📡 ECE</option>
                  <option value="Mechanical">⚙️ Mechanical</option>
                  <option value="Civil">🏗️ Civil</option>
                  <option value="EEE">🔌 EEE</option>
                  <option value="IT">🌐 IT</option>
                </select>
              </div>

              {/* Submit */}
              <button type="submit" className="btn btn-primary">
                ➕ Add Course
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAddCourse;
