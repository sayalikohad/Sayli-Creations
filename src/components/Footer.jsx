
import { Link } from "react-router-dom";

// Social Media Icons
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";

// Contact Icons
import {
  PhoneCall,
  MapPin,
  Mail,
} from "lucide-react";

// Footer Logo
import footerLogo from "../assets/images/footer-logo.webp";

/* =========================================
   COMPANY NAVIGATION
========================================= */

const companyLinks = [
  { title: "About us", path: "/about" },
  { title: "Contact us", path: "/contact" },
  { title: "Blog", path: "/blog" },
  { title: "Media", path: "/media" },
  { title: "Franchise Enquiry", path: "/franchise-enquiry" },
];

/* =========================================
   MAIN MENU
========================================= */

const menuLinks = [
  { title: "Home Decor", path: "/home-decor" },
  { title: "Gifting", path: "/gifting" },
  { title: "Corporate", path: "/corporate" },
  { title: "Weddings", path: "/weddings" },
];

/* =========================================
   POLICY LINKS
========================================= */

const policyLinks = [
  {
    title: "Terms & Conditions",
    path: "/terms-and-conditions",
  },
  {
    title: "Shipping Policy",
    path: "/shipping-policy",
  },
  {
    title: "Return Policy",
    path: "/return-policy",
  },
  {
    title: "Refund & Cancellation Policy",
    path: "/refund-and-cancellation-policy",
  },
  {
    title: "Privacy Policy",
    path: "/privacy-policy",
  },
];

/* =========================================
   SOCIAL MEDIA LINKS
========================================= */

const socialLinks = [
  {
    name: "Instagram",
    icon: FaInstagram,
    url: "",
  },
  {
    name: "Facebook",
    icon: FaFacebookF,
    url: "",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    url: "",
  },
];

/* =========================================
   REUSABLE FOOTER COLUMN
========================================= */

function FooterColumn({ heading, links }) {
  return (
    <div className="footer-column">

      <h3 className="footer-heading">
        {heading}
      </h3>

      <ul className="footer-links">

        {links.map((item) => (
          <li key={item.path}>

            <Link to={item.path}>
              {item.title}
            </Link>

          </li>
        ))}

      </ul>

    </div>
  );
}

/* =========================================
   MAIN FOOTER COMPONENT
========================================= */

export default function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-container">

        {/* Main Footer Grid */}

        <div className="footer-grid">

          {/* Logo and Description */}

          <div className="footer-brand">

            <Link
              to="/"
              className="footer-logo-link"
              aria-label="Sayli Creations Home"
            >

              <img
                src={footerLogo}
                alt="Sayli Creations"
                className="footer-logo"
                loading="lazy"
              />

            </Link>

            <p className="footer-description">

              Crafting meaningful gifts that transform
              special occasions into unforgettable memories
              through thoughtful design, premium quality,
              and timeless elegance.

            </p>

            {/* Social Media Icons */}

            <div className="footer-socials">

              {socialLinks.map(({ name, icon: Icon, url }) =>
                url ? (

                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="footer-social-icon"
                  >

                    <Icon size={19} aria-hidden="true" />

                  </a>

                ) : (

                  <span
                    key={name}
                    className="footer-social-icon"
                    title={`${name} profile not configured`}
                  >

                    <Icon size={19} aria-hidden="true" />

                  </span>

                )
              )}

            </div>

          </div>

          {/* Company Links */}

          <FooterColumn
            heading="Momentz"
            links={companyLinks}
          />

          {/* Main Menu */}

          <FooterColumn
            heading="Main Menu"
            links={menuLinks}
          />

          {/* Policies */}

          <FooterColumn
            heading="Policies"
            links={policyLinks}
          />

        </div>

        {/* =====================================
            BOTTOM CONTACT SECTION
        ===================================== */}

        <div className="footer-contact-grid">

          {/* Phone Numbers */}

          <div className="footer-contact-item">

            <div className="footer-contact-icon">

              <PhoneCall
                size={26}
                strokeWidth={2}
                aria-hidden="true"
              />

            </div>

            <div className="footer-contact-text">

              <a href="tel:+918830867095">
                +91- 8830867095
              </a>

              <a href="tel:+918668285662">
                +91- 8668285662
              </a>

            </div>

          </div>

          {/* Office Address */}

          <div className="footer-contact-item">

            <div className="footer-contact-icon">

              <MapPin
                size={28}
                strokeWidth={2.5}
                aria-hidden="true"
              />

            </div>

            <div className="footer-contact-text">

              <a
                href="https://www.google.com/maps/search/?api=1&query=Plot+No+51+Shiv+Apartments+Opp+Leo+Motors+Hill+Road+Ram+Nagar+Nagpur"
                target="_blank"
                rel="noopener noreferrer"
              >

                Plot No. 51, Shiv Appts. flat No. 102,
                Opp. Leo Motors, Hill Road, Ram Nagar, Nagpur

              </a>

            </div>

          </div>

          {/* Email Address */}

          <div className="footer-contact-item">

            <div className="footer-contact-icon">

              <Mail
                size={26}
                strokeWidth={2}
                aria-hidden="true"
              />

            </div>

            <div className="footer-contact-text">

              <a href="mailto:sayli.creations@yahoo.com">

                sayli.creations@yahoo.com

              </a>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}
