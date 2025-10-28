import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/gallery.css";
import img14 from "../assets/img23.jpg"
import img15 from "../assets/img24.jpg"
import img16 from "../assets/img25.png"
import img17 from "../assets/img26.jpg"
import img18 from "../assets/img27.jpg"
import img19 from "../assets/img28.jpg"

const Gallery = () => {
  return (
    <>
     {/* Hero Section */}


                    <section
  className="hero-gallery"
  style={{
    backgroundImage: `url(${require("../assets/img22.jpg")})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    color: "white",
    padding: "80px 0",
    textAlign: "center",
  }}
>
  <div className="container">
    <h1>Gallery</h1>
    <p>
     Explore moments from our department activities and events
    </p>
  </div>
</section>

      {/* Gallery Section */}
      <section className="container">
        <h2 className="section-title text-center">Department Activities</h2>
        <div className="row g-3">
          <div className="col-sm-6 col-md-4">
            <img
              src={img14}
              alt="Workshop"
              className="img-fluid gallery-img"
            />
          </div>
          <div className="col-sm-6 col-md-4">
            <img
              src={img15}
              alt="Hackathon"
              className="img-fluid gallery-img"
            />
          </div>
          <div className="col-sm-6 col-md-4">
            <img
              src={img16}
              alt="Seminar"
              className="img-fluid gallery-img"
            />
          </div>
          <div className="col-sm-6 col-md-4">
            <img
              src={img17}
              alt="Project Expo"
              className="img-fluid gallery-img"
            />
          </div>
          <div className="col-sm-6 col-md-4">
            <img
              src={img18}
              alt="Lab Session"
              className="img-fluid gallery-img"
            />
          </div>
          <div className="col-sm-6 col-md-4">
            <img
              src={img19}
              alt="Farewell Event"
              className="img-fluid gallery-img"
            />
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

export default Gallery;

