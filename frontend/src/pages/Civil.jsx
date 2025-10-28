import React from "react";

const Civil = () => {
  return (
    <>
      <section
        className="hero-courses"
        style={{
          backgroundImage: `url(${require("../assets/img29.jpg")})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          padding: "80px 0",
          textAlign: "center",
        }}
      >
        <h1>Civil Engineering</h1>
        <p>Building the infrastructure of tomorrow</p>
      </section>

      <section className="container mt-5">
        <h2 className="text-center">Core Subjects</h2>
        <ul>
          <li>Structural Analysis</li>
          <li>Geotechnical Engineering</li>
          <li>Transportation Engineering</li>
          <li>Surveying</li>
          <li>Environmental Engineering</li>
        </ul>
      </section>

      <footer className="text-center p-3 mt-5 bg-light">
        <p>&copy; 2025 Civil Department, Your College</p>
      </footer>
    </>
  );
};

export default Civil;
