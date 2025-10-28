import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm px-4">
      <span className="navbar-brand">Admin Dashboard</span>
      <div className="ms-auto">
        <button className="btn btn-outline-danger">Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
