
import { Link } from "react-router-dom";
import { Star } from "lucide-react";

import productImage from "../assets/images/about-product-1.webp";
import showroom from "../assets/images/about-showroom.webp";

export default function About() {
  return (
    <section className="about-section">

      <div className="about-container">

        {/* Left Product Image */}
        <div className="about-product">

          <img
            src={productImage}
            alt="Premium decorative golden horn"
            className="about-product-image"
            loading="lazy"
          />

          {/* Five Star Rating */}
          <div
            className="about-rating"
            role="img"
            aria-label="Five star graphic"
          >
            {Array.from({ length: 5 }, (_, index) => (
              <Star
                key={index}
                className="about-rating-star"
                fill="currentColor"
                strokeWidth={1}
                aria-hidden="true"
              />
            ))}
          </div>

        </div>

        {/* Middle About Content */}
        <div className="about-content">

          <span className="about-label">
            About
          </span>

          <h2 className="about-heading">
            Who We Are
          </h2>

          <p className="about-description">
            Seeded by Veresh Kaira, Momentz crafts premium
            gifts with thoughtful design and fine craftsmanship,
            transforming diverse occasions into memorable
            experiences that inspire innovation and lasting
            connections.
          </p>

          <Link
            to="/about"
            className="about-button"
          >
            Learn More
          </Link>

        </div>

        {/* Right Showroom Image */}
        <div className="about-showroom">

          <img
            src={showroom}
            alt="Premium gifting showroom"
            className="about-showroom-image"
            loading="lazy"
          />

        </div>

      </div>

    </section>
  );
}
