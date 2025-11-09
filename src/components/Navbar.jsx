import React, { useEffect } from "react";
import "./Navbar.css";

const Navbar = () => {
  useEffect(() => {
    const anime = window.anime; // ✅ get from global
    const nav = document.querySelector(".navbar");
  const handleScroll = () => {
    if (window.scrollY > 50) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  };
  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
    // Animate navbar slide-in
    anime({
      targets: ".navbar",
      translateY: [-80, 0],
      opacity: [0, 1],
      duration: 1000,
      easing: "easeOutExpo",
    });

    // Sequential animations
    const timeline = anime.timeline({ easing: "easeOutExpo" });

    timeline
      .add({
        targets: ".logo",
        opacity: [0, 1],
        translateX: [-40, 0],
        duration: 700,
        delay: 300,
      })
      .add({
        targets: ".nav-links li",
        opacity: [0, 1],
        translateY: [-20, 0],
        delay: anime.stagger(150),
        duration: 500,
      })
      .add({
        targets: ".login-btn",
        opacity: [0, 1],
        scale: [0.8, 1],
        duration: 400,
      });
  }, []);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">EZ Labs</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        
      </div>
    </nav>
  );
};

export default Navbar;







