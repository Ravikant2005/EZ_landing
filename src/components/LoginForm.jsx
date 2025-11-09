import React, { useState, useEffect } from "react";
import "./LoginForm.css";

const LoginForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const anime = window.anime;

    if (anime) {
      anime({
        targets: ".login-form",
        translateY: [50, 0],
        opacity: [0, 1],
        duration: 1000,
        easing: "easeOutExpo",
      });

      anime({
        targets: ".input-group",
        opacity: [0, 1],
        translateY: [20, 0],
        delay: anime.stagger(150, { start: 300 }),
        duration: 600,
        easing: "easeOutExpo",
      });
    }
  }, []);

  // Your client-side validation logic
  const validate = () => {
    const { name, email, phone, message } = form;
    // Check for empty fields (Empty Form Submission is not allowed)
    if (!name || !email || !phone || !message) return false; 
    // Email Validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false; 
    // Phone Validation (assuming 10 digits as per your regex)
    if (!/^[0-9]{10}$/.test(phone)) return false; 
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(""); 
    
    if (!validate()) {
      setStatus("Please fill all fields correctly.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      
      if (res.ok) {
       
        setStatus("Form Submitted"); 
        setForm({ name: "", email: "", phone: "", message: "" }); 
        
        
        if (window.anime) {
          window.anime({
            targets: ".status",
            opacity: [0, 1],
            translateY: [-10, 0],
            duration: 600,
            easing: "easeOutExpo",
          });
        }
      } else {
        // Handle non-2xx API responses
        setStatus("Submission failed. Please try again.");
      }
    } catch (error) {
      // Handle network errors (CORS, server down, etc.)
      console.error("Network or Fetch error:", error);
      setStatus("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="login-page">
        <form onSubmit={handleSubmit} className="login-form">
          <h2>Contact Us</h2>

          {/* Input groups remain the same (controlled components) */}
          <div className="input-group">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="input-group">
            <label>Phone</label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          <div className="input-group">
            <label>Message</label>
            <textarea
              rows="3"
              placeholder="Write your message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            ></textarea>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit"}
          </button>

          {/* Display the status message */}
          {status && <p className="status">{status}</p>} 
        </form>
      </div>
    </section>
  );
};

export default LoginForm;



