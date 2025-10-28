import React from "react";

const EEE = () => {
  return (
    <>
      <section
        className="hero-courses"
        style={{
          backgroundImage: `url(${require("../assets/img31.jpg")})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          padding: "80px 0",
          textAlign: "center",
        }}
      >
        <h1>Electrical & Electronics Engineering</h1>
        <p>Powering the world with electricity and innovation</p>
      </section>

      <section className="container mt-5">
        <h2 className="text-center">Core Subjects</h2>
        <ul>
          <li>Electrical Machines</li>
          <li>Power Systems</li>
          <li>Control Systems</li>
          <li>Power Electronics</li>
          <li>Renewable Energy</li>
        </ul>
      </section>

      <footer className="text-center p-3 mt-5 bg-light">
        <p>&copy; 2025 EEE Department, Your College</p>
      </footer>
    </>
  );
};

export default EEE;
