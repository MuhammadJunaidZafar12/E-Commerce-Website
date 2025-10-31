import React from "react";
import "./HeroSection.css";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to <span>ShopEasy</span></h1>
          <p className="hero-subtitle">
            Discover the best products at unbeatable prices — all in one place.
          </p>
          <Link to="/products" className="hero-btn">
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
