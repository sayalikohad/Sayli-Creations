
import { Link } from "react-router-dom";

import aboutBanner from "../assets/images/about-banner.webp";
import showroomImage from "../assets/images/about-showroom.webp";
import productImage from "../assets/images/about-product-1.webp";
import Services from "../components/Services";
import ContactSphere from "../components/ContactSphere";
import MissionVision from "../components/MissionVision";
import TrustedClients from "../components/TrustedClients";
import GiftingFeatures from "../components/GiftingFeatures";

export default function AboutPage() {
  return (
    <main className="about-page">

      {/* About Hero Banner */}

      <section
        className="about-page-hero"
        style={{
          backgroundImage: `url(${aboutBanner})`,
        }}
      >
        <div className="about-page-hero-container">

          <div className="about-page-hero-content">

            <span className="about-page-hero-label">
              About Sayli Creations
            </span>

            <h1 className="about-page-hero-title">
              Making Every Celebration
              <br className="about-desktop-break" />
              {" "}Thoughtful, Beautiful, and
              <br className="about-desktop-break" />
              {" "}Memorable
            </h1>

            <p className="about-page-hero-description">
              Sayali Creation specializes in handcrafted
              trousseau and gift packaging designed with
              love, creativity, and attention to detail—making
              every occasion truly special.
            </p>

          </div>

        </div>
      </section>

      {/* About Story Section */}

      <section className="about-story-section">

        <div className="about-story-container">

          {/* Left Side Images */}

          <div className="about-story-visual">

            <div className="about-story-image-wrapper">

              <img
                src={showroomImage}
                alt="Sayali Creation showroom"
                className="about-story-image"
                loading="lazy"
              />

            </div>

            {/* Small Overlapping Image */}

            <div className="about-story-overlay">

              <img
                src={productImage}
                alt="Premium handcrafted gift"
                className="about-story-overlay-image"
                loading="lazy"
              />

            </div>

          </div>

          {/* Right Side Content */}

          <div className="about-story-content">

            <span className="about-story-label">
              About
            </span>

            <h2 className="about-story-heading">
              The Heart Behind Sayali Creation
            </h2>

            <div className="about-story-description">

              <p>
                What started as a passion for creative gifting
                has blossomed into a journey of bringing joy
                and elegance to every celebration. At Sayali
                Creation, we believe that every gift tells
                a story, and every package carries an emotion.
              </p>

              <p>
                With years of experience in trousseau packing
                and custom gifting, we understand the privilege
                of being part of countless special moments.
                From weddings and festivals to corporate
                milestones and personal celebrations.
              </p>

              <p>
                Our focus is simple yet profound: attention
                to detail, aesthetic excellence, and emotional
                connection. We don't just pack gifts; we
                create experiences that leave lasting impressions.
              </p>

              <p>
                Whether it's managing bulk orders, designing
                custom packaging, or crafting a festive gift
                idea, we pour our heart into every project
                because we know that it's the little things
                that matter the most.
              </p>

            </div>

            <Link
              to="/contact"
              className="about-story-button"
            >
              Learn More
            </Link>

          </div>

        </div>

      </section>

       {/* Our Services Section */}
      <Services />

      {/* Our Contact Sphere Section */}
      <ContactSphere />

      <MissionVision />

      <TrustedClients />

      <GiftingFeatures />

    </main>
  );
}
