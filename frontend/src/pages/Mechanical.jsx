import React from "react";

const Mechanical = () => {
  return (
    <>
      <section
        className="hero-courses"
        style={{
          backgroundImage: `url(${require("../assets/img34.jpg")})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          padding: "80px 0",
          textAlign: "center",
        }}
      >
        <h1>Mechanical Engineering</h1>
        <p>Designing and innovating machines for tomorrow</p>
      </section>

      <section className="container mt-5">
        <h2 className="text-center">Core Subjects</h2>
        <ul>
          <li>Thermodynamics</li>
          <li>Fluid Mechanics</li>
          <li>Machine Design</li>
          <li>Manufacturing Processes</li>
          <li>Automobile Engineering</li>
        </ul>
      </section>

      <footer className="text-center p-3 mt-5 bg-light">
        <p>&copy; 2025 Mechanical Department, Your College</p>
      </footer>
    </>
  );
};

export default Mechanical;
