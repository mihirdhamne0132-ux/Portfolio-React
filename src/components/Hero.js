import React from "react";

function Hero() {
  return (
    <section className="hero text-white d-flex align-items-center">
      <div className="container">
        <h1 className="display-3 fw-bold">Mihir Dhamne</h1>
        <h2>I'm a Full Stack Java Developer</h2>

        <p className="lead mt-3">
          I design scalable web apps using React and Spring Boot.
        </p>

        <a href="#projects" className="btn btn-primary me-3">View Projects</a>
        <a href="/resume.pdf" className="btn btn-outline-light">Download Resume</a>
      </div>
    </section>
  );
}

export default Hero;