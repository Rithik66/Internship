import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/factulty.css";
import img8 from "../assets/img14.jpeg"
import img9 from "../assets/img15.jpg"
import img10 from "../assets/img16.jpeg"
import img11 from "../assets/img17.jpeg"
import img12 from "../assets/img18.jpg"
import img13 from "../assets/img19.jpg"

const Faculty = () => {
  return (
    <>
      

      {/* Hero Section */}
     <section
  className="hero-faculty"
  style={{
    backgroundImage: `url(${require("../assets/img13.jpg")})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    color: "white",
    padding: "80px 0",
    textAlign: "center",
  }}
>
  <div className="container">
    <h1>Our Faculty Members</h1>
    <p>
     Meet the dedicated faculty of this University   
    </p>
  </div>
</section>

      {/* Faculty Members Section */}
      <section className="container">
        <h2 className="section-title text-center">Faculty Team</h2>
        <div className="row text-center">
          {/* Faculty Member 1 */}
          <div className="col-md-4 mb-4">
            <div className="card p-3 h-100">
              <img
                src={img8}
                alt="Dr. A Kumar"
                className="faculty-img mx-auto"
              />
              <h5 className="card-title">Dr. A. Kumar</h5>
              <p className="card-text">Head of Department</p>
              <p className="card-text">
                <a href="mailto:akumar@college.edu">akumar@college.edu</a>
              </p>
            </div>
          </div>

          {/* Faculty Member 2 */}
          <div className="col-md-4 mb-4">
            <div className="card p-3 h-100">
              <img
                src={img9}
                alt="Mr. E Singh"
                className="faculty-img mx-auto"
              />
              <h5 className="card-title">Mr. E. Singh</h5>
              <p className="card-text">Assistant Professor</p>
              <p className="card-text">
                <a href="mailto:esingh@college.edu">esingh@college.edu</a>
              </p>
            </div>
          </div>

          {/* Faculty Member 3 */}
          <div className="col-md-4 mb-4">
            <div className="card p-3 h-100">
              <img
                src={img10}
                alt="Ms. B Sharma"
                className="faculty-img mx-auto"
              />
              <h5 className="card-title">Ms. B. Sharma</h5>
              <p className="card-text">Assistant Professor</p>
              <p className="card-text">
                <a href="mailto:bsharma@college.edu">bsharma@college.edu</a>
              </p>
            </div>
          </div>

          {/* Faculty Member 4 */}
          <div className="col-md-4 mb-4">
            <div className="card p-3 h-100">
              <img
                src={img11}
                alt="Mr. C Patel"
                className="faculty-img mx-auto"
              />
              <h5 className="card-title">Mr. C. Patel</h5>
              <p className="card-text">Lecturer</p>
              <p className="card-text">
                <a href="mailto:cpatel@college.edu">cpatel@college.edu</a>
              </p>
            </div>
          </div>

          {/* Faculty Member 5 */}
          <div className="col-md-4 mb-4">
            <div className="card p-3 h-100">
              <img
                src={img12}
                alt="Ms. D Nair"
                className="faculty-img mx-auto"
              />
              <h5 className="card-title">Ms. D. Nair</h5>
              <p className="card-text">Lecturer</p>
              <p className="card-text">
                <a href="mailto:dnair@college.edu">dnair@college.edu</a>
              </p>
            </div>
          </div>

          {/* Faculty Member 6 */}
          <div className="col-md-4 mb-4">
            <div className="card p-3 h-100">
              <img
                src={img13}
                alt="Ms. F Roy"
                className="faculty-img mx-auto"
              />
              <h5 className="card-title">Ms. F. Roy</h5>
              <p className="card-text">Lab Instructor</p>
              <p className="card-text">
                <a href="mailto:froy@college.edu">froy@college.edu</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center p-3 mt-5 bg-light">
        <p>&copy; 2025 Department of Computer Science, Your College Name</p>
        <p>Contact: csdept@yourcollege.edu | +91-12345-67890</p>
      </footer>
    </>
  );
};

export default Faculty;
