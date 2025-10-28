import React from "react";
import { Outlet } from "react-router-dom";
import DeptSidebar from "../components/DeptSidebar";

const DeptLayout = () => {
  return (
    <div className="d-flex">
      {/* Department Sidebar */}
      <DeptSidebar />

      {/* Page Content */}
      <div className="flex-grow-1 p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default DeptLayout;
