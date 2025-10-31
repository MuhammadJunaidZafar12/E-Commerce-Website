import React, { useState, useEffect } from "react";
import "./Testimonials.css";

const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah Johnson",
      review:
        "ShopEasy makes online shopping so convenient! The products are amazing and delivery is super fast.",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Mark Thompson",
      review:
        "Excellent experience. The website is easy to use and I found exactly what I was looking for.",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Emily Carter",
      review:
        "I love the quality of the items I ordered. Customer support was very responsive too!",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      name: "John Anderson",
      review:
        "Prices are fair, delivery was on time, and the packaging was perfect. Highly recommend ShopEasy!",
      image: "https://randomuser.me/api/portraits/men/41.jpg",
    },
    {
      name: "Lisa Brown",
      review:
        "Great deals and awesome product quality! I’ll definitely shop here again.",
      image: "https://randomuser.me/api/portraits/women/24.jpg",
    },
    {
      name: "David Wilson",
      review:
        "Love the user interface — clean, fast, and reliable. Great shopping experience overall!",
      image: "https://randomuser.me/api/portraits/men/52.jpg",
    },
  ];

  const [index, setIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 600) setCardsPerView(1);
      else if (window.innerWidth < 900) setCardsPerView(2);
      else setCardsPerView(3);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  const getVisibleReviews = () => {
    const visible = [];
    for (let i = 0; i < cardsPerView; i++) {
      visible.push(reviews[(index + i) % reviews.length]);
    }
    return visible;
  };

  const visibleReviews = getVisibleReviews();

  return (
    <section className="testimonials">
      <h2 className="testimonials-title">What Our Customers Say</h2>

      <div className="testimonial-slider">
        <div className="testimonial-inner">
          {visibleReviews.map((r, i) => (
            <div
              key={i}
              className="testimonial-card"
              style={{ flex: `0 0 calc(100% / ${cardsPerView})` }}
            >
              <img src={r.image} alt={r.name} />
              <p className="review">“{r.review}”</p>
              <h4 className="name">- {r.name}</h4>
            </div>
          ))}
        </div>
      </div>

      <div className="dots">
        {reviews.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
