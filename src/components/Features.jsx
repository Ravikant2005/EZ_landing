import React, { useEffect } from "react";
import "./Features.css";

const features = [
  { title: "Fast Deployment", desc: "Launch your ideas quickly with our tools." },
  { title: "Secure APIs", desc: "Built with security and scalability in mind." },
  { title: "Responsive Design", desc: "Optimized for all devices and screen sizes." },
];

const Features = () => {
  useEffect(() => {
    const anime = window.anime;

    // Animate section title
    anime({
      targets: ".features-title",
      opacity: [0, 1],
      translateY: [-30, 0],
      duration: 800,
      easing: "easeOutExpo",
      delay: 200,
    });

    // Animate feature cards with staggered fade + scale
    anime({
      targets: ".feature-card",
      opacity: [0, 1],
      scale: [0.8, 1],
      translateY: [40, 0],
      delay: anime.stagger(200, { start: 500 }),
      duration: 800,
      easing: "easeOutExpo",
    });
  }, []);

  return (
    <section id="about" className="features-section">
      <div className="features-container">
        <h2 className="features-title">Why Choose EZ Labs?</h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

