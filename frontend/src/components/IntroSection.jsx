import React from "react";
import "./IntroSection.css";
import { Link } from "react-router-dom";
import shopImage from "../assets/shop.jpg"; // Replace with your own image

const IntroSection = () => {
  return (
    <section className="intro">
      <div className="intro-wrapper">
        {/* Image Section */}
        <div className="intro-left">
          <div className="image-box">
            <img src={shopImage} alt="Easy Shop products" />
          </div>
        </div>

        {/* Content Section */}
        <div className="intro-right">
          <h1 className="intro-title">
            Your Trusted Destination for Easy Shopping
          </h1>

          <p className="intro-desc">
            Welcome to <strong>Easy Shop</strong> — your one-stop store for
            everything you love. From the latest electronics to fashion trends
            and home essentials, we make online shopping effortless, reliable,
            and fun.
          </p>

          <div className="intro-stats">
            <div className="stat-box">
              <h2>99%</h2>
              <p>Happy Customers</p>
            </div>
            <div className="stat-box">
              <h2>250K+</h2>
              <p>Products Sold</p>
            </div>
          </div>

          <Link to="/products" className="intro-btn">
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
