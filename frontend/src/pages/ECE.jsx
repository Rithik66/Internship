import React from "react";

const ECE = () => {
  return (
    <>
      <section
        className="hero-courses"
        style={{
          backgroundImage: `url(${require("../assets/img32.jpg")})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          padding: "80px 0",
          textAlign: "center",
        }}
      >
        <h1>Electronics & Communication Engineering</h1>
        <p>Building smart systems with electronics and communication</p>
      </section>

      <section className="container mt-5">
        <h2 className="text-center">Core Subjects</h2>
        <ul>
          <li>Digital Electronics</li>
          <li>Signals and Systems</li>
          <li>Microprocessors</li>
          <li>Communication Systems</li>
          <li>VLSI Design</li>
        </ul>
      </section>

      <footer className="text-center p-3 mt-5 bg-light">
        <p>&copy; 2025 ECE Department, Your College</p>
      </footer>
    </>
  );
};

export default ECE;
