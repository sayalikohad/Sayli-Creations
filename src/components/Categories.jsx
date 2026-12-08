
import { Link } from "react-router-dom";

import homeDecor from "../assets/images/home-decor.webp";
import gifting from "../assets/images/gifting.webp";
import corporate from "../assets/images/corporate.webp";
import weddings from "../assets/images/weddings.webp";

const categories = [
  {
    id: "01",
    title: "Home Decor",
    image: homeDecor,
    link: "/home-decor",
  },
  {
    id: "02",
    title: "Gifting",
    image: gifting,
    link: "/gifting",
  },
  {
    id: "03",
    title: "Corporate",
    image: corporate,
    link: "/corporate",
  },
  {
    id: "04",
    title: "Weddings",
    image: weddings,
    link: "/weddings",
  },
];

export default function Categories() {
  return (
    <section className="category-section">

      {/* SVG Custom Shapes */}
      <svg
        width="0"
        height="0"
        className="absolute"
        aria-hidden="true"
      >
        <defs>

          {/* Main Card Shape */}
          <clipPath
            id="category-card-shape"
            clipPathUnits="objectBoundingBox"
          >
            <path
              d="M 0.24,0
                 H 0.92
                 Q 1,0 1,0.08
                 V 0.92
                 Q 1,1 0.92,1
                 H 0.08
                 Q 0,1 0,0.92
                 V 0.24
                 Q 0,0.18 0.055,0.165
                 Q 0.18,0.15 0.18,0.055
                 Q 0.18,0 0.24,0
                 Z"
            />
          </clipPath>

          {/* Black Content Box Shape */}
          <clipPath
            id="category-content-shape"
            clipPathUnits="objectBoundingBox"
          >
            <path
              d="M 0.08,0
                 H 0.32
                 C 0.39,0 0.40,0.15 0.46,0.15
                 H 0.54
                 C 0.60,0.15 0.61,0 0.68,0
                 H 0.92
                 Q 1,0 1,0.20
                 V 0.80
                 Q 1,1 0.92,1
                 H 0.08
                 Q 0,1 0,0.80
                 V 0.20
                 Q 0,0 0.08,0
                 Z"
            />
          </clipPath>

        </defs>
      </svg>

      <div className="category-container">

        <div className="category-grid">

          {categories.map((category) => (

            <article
              key={category.id}
              className="category-card group"
            >

              {/* Product Image */}
              <div className="category-image-wrapper">

                <img
                  src={category.image}
                  alt={category.title}
                  loading="lazy"
                  className="category-image"
                />

              </div>

              {/* Number Badge */}
              <span className="category-number">
                {category.id}
              </span>

              {/* Custom Black Content Box */}
              <div className="category-content">

                {/* Black Background Shape */}
                <div
                  className="category-content-shape"
                  aria-hidden="true"
                />

                {/* Card Content */}
                <div className="category-content-inner">

                  <h3>{category.title}</h3>

                  <p>Celebrate Professional Moments</p>

                  <Link
                    to={category.link}
                    className="category-button"
                    aria-label={`Explore ${category.title}`}
                  >
                    Explore
                  </Link>

                </div>

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}
