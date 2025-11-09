import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";

import Footer from "./components/Footer";
import "./App.css";
import LoginForm from "./components/LoginForm";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <LoginForm />
      <Footer />
    </>
  );
};

export default App;

