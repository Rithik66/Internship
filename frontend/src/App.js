import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import AdminLayout from "./layout/AdminLayout";
import DeptLayout from "./layout/DeptLayout";
// Import Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Faculty from "./pages/Factulty";
import Courses from "./pages/Course";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Navbar from "./pages/navbar";
import Login from "./pages/Login";

import CSE from "./pages/CSE";
import ECE from "./pages/ECE";
import Mechanical from "./pages/Mechanical";
import Civil from "./pages/Civil";
import EEE from "./pages/EEE";
import IT from "./pages/IT";
import AddCourse from "./pages/AddCourse";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
       
        
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<AdminLayout />} />
        <Route path="/departments" element={<DeptLayout />}/>
        <Route path="/addcourse" element={<AddCourse />} />
     
       
        <Route path="/cse" element={<CSE />} />
        <Route path="/ece" element={<ECE />} />
        <Route path="/mech" element={<Mechanical />} />
        <Route path="/civil" element={<Civil />} />
        <Route path="/eee" element={<EEE />} />
        <Route path="/it" element={<IT />} />
        
      </Routes>
      </Router>
  );
}

export default App;
