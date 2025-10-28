import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/about.css";


const About = () => {
  return (
    <>
      
      {/* Hero Section */}
    <section
  className="hero-about"
  style={{
    backgroundImage: `url(${require("../assets/img12.jpg")})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    color: "white",
    padding: "80px 0",
    textAlign: "center",
  }}
>
  <div className="container">
    <h1>About Our Department</h1>
    <p>
      Dedicated to excellence in teaching, learning, and research in Computer Science
    </p>
  </div>
</section>


      {/* About Content */}
      <section className="container">
        <h2 className="section-title text-center">Who We Are</h2>
        <p className="text-center">
          The Department of Computer Science at Your College offers undergraduate
          and postgraduate programs designed to equip students with the necessary
          technical skills, research mindset, and ethical values to excel in the
          technology industry.
        </p>
      </section>

      {/* Mission and Vision */}
      <section className="container">
        <div className="row text-center">
          <div className="col-md-6 mb-3">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="card-title">Our Mission</h3>
                <p className="card-text">
                  To provide high-quality education in computer science and
                  prepare students for impactful careers through innovative
                  teaching, practical exposure, and research activities.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-3">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="card-title">Our Vision</h3>
                <p className="card-text">
                  To be a center of excellence in computer science education and
                  research, fostering innovation and contributing to the
                  technological advancement of society.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container text-center">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">Experienced Faculty</h5>
                <p className="card-text">
                  Learn from qualified and experienced professors who mentor
                  students in academic and project-based learning.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">Modern Labs</h5>
                <p className="card-text">
                  Access to well-equipped computer labs with updated software and
                  hardware for practical learning and research.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">Industry Collaboration</h5>
                <p className="card-text">
                  Opportunities for internships, workshops, and seminars in
                  collaboration with IT industries to gain practical exposure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center p-3 bg-light mt-4">
        <p>&copy; 2025 Department of Computer Science, Your College Name</p>
        <p>Contact: csdept@yourcollege.edu | +91-12345-67890</p>
      </footer>
    </>
  );
};

export default About;
