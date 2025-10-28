import React from "react";

const CSE = () => {
  return (
    <>
      <section
        className="hero-courses"
        style={{
          backgroundImage: `url(${require("../assets/img30.jpg")})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          padding: "80px 0",
          textAlign: "center",
        }}
      >
        <h1>Computer Science & Engineering</h1>
        <p>Shaping the future with innovation and technology</p>
      </section>

      <section className="container mt-5">
        <h2 className="text-center">Core Subjects</h2>
        <ul>
          <li>Data Structures</li>
          <li>Algorithms</li>
          <li>Operating Systems</li>
          <li>Database Management Systems</li>
          <li>Machine Learning</li>
        </ul>
      </section>

      <footer className="text-center p-3 mt-5 bg-light">
        <p>&copy; 2025 CSE Department, Your College</p>
      </footer>
    </>
  );
};

export default CSE;
