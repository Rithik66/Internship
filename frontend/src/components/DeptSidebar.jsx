import React from "react";
import { NavLink } from "react-router-dom";

const DeptSidebar = () => {
  return (
    <div className="bg-secondary text-white vh-100 p-3" style={{ width: "200px" }}>
      <h5 className="text-center mb-4">Departments</h5>
      <ul className="nav flex-column">
        <li className="nav-item mb-2">
          <NavLink to="./pages/CSE" className="nav-link text-white">💻 CSE</NavLink>
        </li>
        <li className="nav-item mb-2">
          <NavLink to="/departments/ece" className="nav-link text-white">📡 ECE</NavLink>
        </li>
        <li className="nav-item mb-2">
          <NavLink to="/departments/mech" className="nav-link text-white">⚙️ Mechanical</NavLink>
        </li>
        <li className="nav-item mb-2">
          <NavLink to="/departments/civil" className="nav-link text-white">🏗️ Civil</NavLink>
        </li>
        <li className="nav-item mb-2">
          <NavLink to="/departments/eee" className="nav-link text-white">🔌 EEE</NavLink>
        </li>
        <li className="nav-item mb-2">
          <NavLink to="/departments/it" className="nav-link text-white">🌐 IT</NavLink>
        </li>
      </ul>
    </div>
  );
};

export default DeptSidebar;



