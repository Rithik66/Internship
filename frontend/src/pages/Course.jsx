// import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "../css/course.css";

// const Course = () => {
//   return (
//     <>
     
//       {/* Hero Section */}
//     <section
//   className="hero-contact"
//   style={{
//     backgroundImage: `url(${require("../assets/img21.jpg")})`,
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//     backgroundRepeat: "no-repeat",
//     color: "white",
//     padding: "80px 0",
//     textAlign: "center",
//   }}
// >
//   <div className="container">
//     <h1>Courses Offered</h1>
//     <p>
//      Explore the UG and PG programs offered by our department
//     </p>
//   </div>
// </section>



//       {/* Courses Offered Section */}
//       <section className="container">
//         <h2 className="section-title text-center">
//           Undergraduate Courses (B.Sc. Computer Science)
//         </h2>
//         <div className="row">
//           {/* Year 1 */}
//           <div className="col-md-4 mb-3">
//             <div className="card h-100">
//               <div className="card-body">
//                 <h5 className="card-title">Year 1</h5>
//                 <ul>
//                   <li>Programming in C</li>
//                   <li>Mathematics for Computing</li>
//                   <li>Digital Logic and Circuits</li>
//                   <li>Computer Organization</li>
//                   <li>Office Automation Tools</li>
//                 </ul>
//               </div>
//             </div>
//           </div>

//           {/* Year 2 */}
//           <div className="col-md-4 mb-3">
//             <div className="card h-100">
//               <div className="card-body">
//                 <h5 className="card-title">Year 2</h5>
//                 <ul>
//                   <li>Data Structures</li>
//                   <li>Object-Oriented Programming (Java)</li>
//                   <li>Database Management Systems</li>
//                   <li>Operating Systems</li>
//                   <li>Web Technology Basics</li>
//                 </ul>
//               </div>
//             </div>
//           </div>

//           {/* Year 3 */}
//           <div className="col-md-4 mb-3">
//             <div className="card h-100">
//               <div className="card-body">
//                 <h5 className="card-title">Year 3</h5>
//                 <ul>
//                   <li>Computer Networks</li>
//                   <li>Software Engineering</li>
//                   <li>Web Programming (HTML, CSS, JS)</li>
//                   <li>Project Work</li>
//                   <li>Electives: AI, Cloud Computing</li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* PG Courses */}
//         <h2 className="section-title text-center mt-5">
//           Postgraduate Courses (M.Sc. Computer Science)
//         </h2>
//         <div className="row">
//           {/* Semester 1 */}
//           <div className="col-md-6 mb-3">
//             <div className="card h-100">
//               <div className="card-body">
//                 <h5 className="card-title">Semester 1</h5>
//                 <ul>
//                   <li>Advanced Algorithms</li>
//                   <li>Advanced Operating Systems</li>
//                   <li>Data Mining</li>
//                   <li>Research Methodology</li>
//                 </ul>
//               </div>
//             </div>
//           </div>

//           {/* Semester 2 */}
//           <div className="col-md-6 mb-3">
//             <div className="card h-100">
//               <div className="card-body">
//                 <h5 className="card-title">Semester 2</h5>
//                 <ul>
//                   <li>Machine Learning</li>
//                   <li>Cloud Computing</li>
//                   <li>Big Data Analytics</li>
//                   <li>Project Work and Dissertation</li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="text-center p-3 mt-5 bg-light">
//         <p>&copy; 2025 Department of Computer Science, Your College Name</p>
//         <p>Contact: csdept@yourcollege.edu | +91-12345-67890</p>
//       </footer>
//     </>
//   );
// };

// export default Course;


// import React, { useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "../css/course.css";


// const subjects = [
//   { id: 1, name: "Data Structures" },
//   { id: 2, name: "Computer Networks" },
//   { id: 3, name: "Operating Systems" },
//   { id: 4, name: "Database Management Systems" },
//   { id: 5, name: "Artificial Intelligence" },
//   { id: 6, name: "Machine Learning" },
//   { id: 7, name: "Cloud Computing" },
//   { id: 8, name: "Software Engineering" },
//   { id: 9, name: "Digital Electronics" },
//   { id: 10, name: "Compiler Design" },
// ];

// const EngineeringCourses = () => {
//   const [selected, setSelected] = useState([]);

//   const handleCheckbox = (subject) => {
//     if (selected.includes(subject)) {
//       setSelected(selected.filter((s) => s !== subject));
//     } else {
//       if (selected.length < 5) {
//         setSelected([...selected, subject]);
//       } else {
//         alert("⚠️ You can select only 5 subjects maximum.");
//       }
//     }
//   };

//   const handleSubmit = () => {
//     if (selected.length === 0) {
//       alert("Please select at least one subject.");
//     } else {
//       alert("✅ You selected: " + selected.join(", "));
//     }
//   };

//   return (
//     <>
//       {/* Hero Section */}
//       <section
//         className="hero-courses"
//         style={{
//           backgroundImage: `url(${require("../assets/img21.jpg")})`,
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           color: "white",
//           padding: "80px 0",
//           textAlign: "center",
//         }}
//       >
//         <div className="container">
//           <h1>Engineering Courses</h1>
//           <p>Select up to 5 subjects of your choice</p>
//         </div>
//       </section>

//       {/* Subject Selection */}
//       <section className="container mt-5">
//         <h2 className="text-center mb-4">Choose Your Subjects</h2>
//         <div className="row">
//           {subjects.map((subj) => (
//             <div className="col-md-4 mb-3" key={subj.id}>
//               <div className="card p-3">
//                 <div className="form-check">
//                   <input
//                     type="checkbox"
//                     id={subj.name}
//                     className="form-check-input"
//                     checked={selected.includes(subj.name)}
//                     onChange={() => handleCheckbox(subj.name)}
//                   />
//                   <label className="form-check-label" htmlFor={subj.name}>
//                     {subj.name}
//                   </label>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="text-center mt-4">
//           <button className="btn btn-primary" onClick={handleSubmit}>
//             Submit
//           </button>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="text-center p-3 mt-5 bg-light">
//         <p>&copy; 2025 Department of Engineering, Your College Name</p>
//         <p>Contact: engdept@yourcollege.edu | +91-12345-67890</p>
//       </footer>
//     </>
//   );
// };

// export default EngineeringCourses;


import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/course.css";
import { useNavigate } from "react-router-dom";

const departments = [
  { id: 1, name: "Computer Science & Engineering", route: "/cse" },
  { id: 2, name: "Electronics & Communication Engineering", route: "/ece" },
  { id: 3, name: "Mechanical Engineering", route: "/mech" },
  { id: 4, name: "Civil Engineering", route: "/civil" },
  { id: 5, name: "Electrical & Electronics Engineering", route: "/eee" },
  { id: 6, name: "Information Technology", route: "/it" },
];

const EngineeringDepartments = () => {
  const navigate = useNavigate();

  const handleClick = (route) => {
    navigate(route);
  };

  return (
    <>
      {/* Hero Section */}
      <section
        className="hero-courses"
        style={{
          backgroundImage: `url(${require("../assets/img21.jpg")})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          padding: "80px 0",
          textAlign: "center",
        }}
      >
        <div className="container">
          <h1>Engineering Departments</h1>
          <p>Explore different branches of engineering offered in our college</p>
        </div>
      </section>

      {/* Departments Section */}
      <section className="container mt-5">
        <h2 className="text-center mb-4">Choose a Department</h2>
        <div className="row">
          {departments.map((dept) => (
            <div className="col-md-4 mb-3" key={dept.id}>
              <div
                className="card p-4 h-100 text-center department-card"
                onClick={() => handleClick(dept.route)}
                style={{ cursor: "pointer" }}
              >
                <h5>{dept.name}</h5>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center p-3 mt-5 bg-light">
        <p>&copy; 2025 Department of Engineering, Your College Name</p>
        <p>Contact: engdept@yourcollege.edu | +91-12345-67890</p>
      </footer>
    </>
  );
};

export default EngineeringDepartments;
