
import { Link } from "react-router-dom";

const services = [
  {
    id: 1,
    title: "Wedding Gifts",
    subtitle: "Trousseau Packing",
    description:
      "Elegant and traditional trousseau packaging that makes your wedding gifts memorable and beautiful.",
    link: "/weddings",
  },
  {
    id: 2,
    title: "Personalised",
    subtitle: "Trousseau Packing",
    description:
      "Custom-designed packaging tailored to your unique style, preferences, and personal touch.",
    link: "/gifting",
  },
  {
    id: 3,
    title: "Festival Trousseau",
    subtitle: "Packing",
    description:
      "Celebrate every festival with beautifully themed gift packaging that reflects tradition and joy.",
    link: "/gifting",
  },
];

export default function Services() {
  return (
    <section className="services-section">

      <div className="services-container">

        {/* Section Heading */}

        <div className="about-section-intro">

          <h2 className="about-pill-heading">
            Our Services
          </h2>

          <p className="about-section-subtitle">
            Thoughtfully crafted solutions for every
            celebration and occasion
          </p>

        </div>

        {/* Services Grid */}

        <div className="services-grid">

          {services.map((service) => (

            <article
              key={service.id}
              className="service-card"
            >

              {/* Green Circle */}

              <div
                className="service-circle"
                aria-hidden="true"
              />

              {/* Service Title */}

              <h3 className="service-title">
                {service.title}
                <br />
                {service.subtitle}
              </h3>

              {/* Service Description */}

              <p className="service-description">
                {service.description}
              </p>

              {/* Learn More Button */}

              <Link
                to={service.link}
                className="service-button"
                aria-label={`Learn more about ${service.title} ${service.subtitle}`}
              >
                Learn More
              </Link>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}
