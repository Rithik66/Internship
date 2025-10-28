import React from "react";

const IT = () => {
  return (
    <>
      <section
        className="hero-courses"
        style={{
          backgroundImage: `url(${require("../assets/img33.jpg")})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          padding: "80px 0",
          textAlign: "center",
        }}
      >
        <h1>Information Technology</h1>
        <p>Empowering the digital world with IT solutions</p>
      </section>

      <section className="container mt-5">
        <h2 className="text-center">Core Subjects</h2>
        <ul>
          <li>Programming in Java</li>
          <li>Web Technologies</li>
          <li>Software Engineering</li>
          <li>Cloud Computing</li>
          <li>Cyber Security</li>
        </ul>
      </section>

      <footer className="text-center p-3 mt-5 bg-light">
        <p>&copy; 2025 IT Department, Your College</p>
      </footer>
    </>
  );
};

export default IT;
