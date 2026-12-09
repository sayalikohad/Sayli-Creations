import { useState } from "react";
import "../assets/css/ShippingPolicyPage.css"; /* hero styles */
import "../assets/css/ContactPage.css";

const EMAIL = "sayli.creations@yahoo.com";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const MailIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
const PhoneIcon = () => (
  <svg {...iconProps}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);
const PinIcon = () => (
  <svg {...iconProps}>
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const ClockIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

const MAP_SRC =
  "https://maps.google.com/maps?q=Plot%20No.%2051%2C%20Shiv%20Appts.%20flat%20No.%20102%2C%20Opp.%20Leo%20Motors%2C%20Hill%20Road%2C%20Ram%20Nagar%2C%20Nagpur&t=m&z=15&output=embed&iwloc=near";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Abhi form mail app me khulta hai (mailto). Backend ho toh yaha API call laga sakte ho.
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <main className="sp-page">
      <section className="sp-hero">
        <span className="sp-eyebrow">SAYLI CREATIONS</span>
        <h1>Contact Us</h1>
        <div className="sp-divider">
          <span />
        </div>
        <p>We would love to hear from you. Reach out to us anytime.</p>
      </section>

      <section className="cp-container">
        <div className="cp-info">
          <h2>Contact Information</h2>

          <div className="cp-card">
            <div className="cp-icon"><MailIcon /></div>
            <div>
              <h3>Email</h3>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
          </div>

          <div className="cp-card">
            <div className="cp-icon"><PhoneIcon /></div>
            <div>
              <h3>Phone</h3>
              <a href="tel:+918830867095">+91- 8830867095</a>
              <a href="tel:+918668285662">+91- 8668285662</a>
            </div>
          </div>

          <div className="cp-card">
            <div className="cp-icon"><PinIcon /></div>
            <div>
              <h3>Location</h3>
              <p>
                Plot No. 51, Shiv Appts. flat No. 102, Opp. Leo Motors, Hill
                Road, Ram Nagar, Nagpur
              </p>
            </div>
          </div>

          <div className="cp-card">
            <div className="cp-icon"><ClockIcon /></div>
            <div>
              <h3>Working Hours</h3>
              <p>Monday – Saturday | 10:00 AM – 7:00 PM</p>
            </div>
          </div>
        </div>

        <div className="cp-form-card">
          <h2>Send Us a Message</h2>
          <form className="cp-form" onSubmit={handleSubmit}>
            <div className="cp-field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" required
                value={form.name} onChange={handleChange} placeholder="Your name" />
            </div>

            <div className="cp-field">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" type="tel"
                value={form.phone} onChange={handleChange} placeholder="Your phone number" />
            </div>

            <div className="cp-field full">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required
                value={form.email} onChange={handleChange} placeholder="Your email address" />
            </div>

            <div className="cp-field full">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required
                value={form.message} onChange={handleChange} placeholder="How can we help you?" />
            </div>

            <button type="submit" className="cp-btn">Send Message</button>
          </form>
        </div>
      </section>

      <section className="cp-map">
        <iframe
          title="Sayli Creations location"
          src={MAP_SRC}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </main>
  );
}