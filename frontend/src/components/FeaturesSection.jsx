import React from "react";
import "./FeaturesSection.css";
import { FaCreditCard, FaTruck, FaBoxOpen, FaHeart } from "react-icons/fa";

const FeaturesSection = () => {
  const features = [
    {
      icon: <FaCreditCard />,
      title: "Secure Payment",
      desc: "Your transactions are protected and encrypted.",
    },
    {
      icon: <FaTruck />,
      title: "Free Shipping",
      desc: "Enjoy free delivery on all orders above $50.",
    },
    {
      icon: <FaBoxOpen />,
      title: "Delivered with Care",
      desc: "Every order is packed carefully and shipped fast.",
    },
    {
      icon: <FaHeart />,
      title: "Excellent Service",
      desc: "We value every customer and ensure top support.",
    },
  ];

  return (
    <section className="features">
      <div className="features-container">
        {features.map((item, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
