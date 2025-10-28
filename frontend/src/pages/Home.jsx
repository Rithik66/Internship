import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/home.css";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Link } from "react-router-dom";

import img1 from "../assets/img4.jpeg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img7.jpeg";
import img4 from "../assets/img1.jpg";
import img5 from "../assets/img3.jpg";
import img6 from "../assets/img9.jpg";
import img7 from "../assets/img11.jpg";

const images = [
  { id: 1, image: img4 },
  { id: 2, image: img5 },
  { id: 3, image: img6 },
  { id: 3, image: img7 },
];

const Home = () => {
  return (
    <>
      {/* Carousel */}
      <div className="max-w-4xl mx-auto">
        <Carousel autoPlay infiniteLoop showThumbs={false} showStatus={false} interval={3000} width="100%" height="50%">
          {images.map((item) => (
            <div key={item.id}>
              <img src={item.image} alt={`Slide ${item.id}`} />
            </div>
          ))}
        </Carousel>
      </div>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>
            WELCOME TO THE <span>UNIVERSITY</span>
          </h1>
          <p>Empowering students with knowledge and skills for the future</p>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="container text-center">
        <h2 className="section-title">About Our Department</h2>
        <p>
          The Department of Computer Science offers innovative programs and a
          nurturing environment for students to excel in the field of technology.
          <br />
          <Link to="../pages/about" className="btn btn-primary mt-2">
            Learn More
          </Link>
        </p>
      </section>

      {/* Faculty & Courses Preview Section */}
      <section className="container">
        <h2 className="section-title text-center">Our Faculty & Courses</h2>
        <div className="row">
          <div className="col-md-6 mb-3">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Expert Faculty Members</h5>
                <p className="card-text">
                  Meet our experienced faculty who guide and mentor students in
                  various domains of computer science.
                </p>
                <Link to="../pages/factulty" className="btn btn-outline-primary">
                  View Faculty
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-3">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Courses Offered</h5>
                <p className="card-text">
                  We offer undergraduate and postgraduate programs with updated
                  curriculum to meet industry standards.
                </p>
                <Link to="../pages/course" className="btn btn-outline-primary">
                  View Courses
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="container text-center">
        <h2 className="section-title">Gallery</h2>
        <div className="row g-2">
          <div className="col-4">
            <img src={img1} className="img-fluid rounded" alt="Gallery" />
          </div>
          <div className="col-4">
            <img src={img2} className="img-fluid rounded" alt="Gallery" />
          </div>
          <div className="col-4">
            <img src={img3} className="img-fluid rounded" alt="Gallery" />
          </div>
        </div>
        <Link to="../pages/gallery" className="btn btn-primary mt-3">
          View Gallery
        </Link>
      </section>

      {/* Footer */}
      <footer className="text-center p-3 bg-light mt-4">
        <p>&copy; 2025 Department of Computer Science, Your College Name</p>
        <p>Contact: csdept@yourcollege.edu | +91-12345-67890</p>
      </footer>
    </>
  );
};

export default Home;
