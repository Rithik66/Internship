import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="bg-dark text-white vh-100 p-3" style={{ width: "220px" }}>
      <h4 className="text-center mb-4">Admin Panel</h4>
      <ul className="nav flex-column">
        <li className="nav-item mb-2">
          <NavLink to="/" end className="nav-link text-white">
            🏠 Dashboard
          </NavLink>
        </li>
        <li className="nav-item mb-2">
          <NavLink to="/add-course" className="nav-link text-white">
            ➕ Add Course
          </NavLink>
        </li>
        <li className="nav-item mb-2">
          <NavLink to="/departments" className="nav-link text-white">
            🏫 Departments
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
