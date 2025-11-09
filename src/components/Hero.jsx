import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Welcome to EZ Labs</h1>
        <p>
          Building scalable, secure, and beautiful web experiences for the future.
        </p>
        <a href="#contact" className="cta-btn">Contact Us</a>
      </div>
    </section>
  );
};

export default Hero;



