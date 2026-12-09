import "../assets/css/TermsConditions.css";

const termsSections = [
  {
    title: "1. Introduction & Acceptance",
    points: [
      "By accessing and using the Sayali Creations website, you agree to be bound by these terms and conditions.",
      "These terms apply to all users, visitors, and buyers on this website.",
    ],
  },
  {
    title: "2. Eligibility",
    points: [
      "You confirm that you are at least 18 years old or using this Website under the supervision of a parent or legal guardian.",
      "You have the legal capacity to enter into a binding agreement.",
    ],
  },
  {
    title: "3. Use of Website",
    points: [
      "You agree not to misuse the site, copy content, or use any material for commercial exploitation without permission.",
      "Registered users must keep their account credentials confidential.",
    ],
  },
  {
    title: "4. Order Acceptance",
    points: [
      "All orders are subject to acceptance and availability.",
      "Sayali Creations reserves the right to refuse or cancel any order for any reason including pricing errors, stock inaccuracies, or suspected fraud.",
    ],
  },
  {
    title: "5. Product Information",
    points: [
      "All product descriptions, images, and prices are provided for reference only.",
      "Slight variations in color, look, or size due to screen settings or manual craftsmanship may occur.",
    ],
  },
  {
    title: "6. Pricing & Payments",
    points: [
      "Prices shown are in INR and inclusive of applicable taxes.",
      "Payments are processed through secure third-party gateways. Sayali Creations is not responsible for payment gateway delays or bank processing errors.",
    ],
  },
  {
    title: "7. Shipping & Delivery",
    points: [
      "Delivery timelines are estimates based on carrier performance and location.",
      "Tracking information will be shared once the order is shipped.",
    ],
  },
  {
    title: "8. Returns & Refunds",
    points: [
      "Return, exchange, refund, and cancellation policies form part of these Terms & Conditions and must be read separately.",
      "Customers are advised to review the Return & Refund Policy before making a purchase to understand eligibility, timelines, and procedures.",
    ],
  },
  {
    title: "9. Limitation of Liability",
    points: [
      "Sayali Creations is not liable for indirect or consequential losses, including courier delays or external events.",
      "The company does not guarantee uninterrupted access to the website and is not responsible for technical errors or downtime.",
    ],
  },
  {
    title: "10. Intellectual Property",
    points: [
      "All content on this website, including images, text, and designs, belongs to Sayali Creations and cannot be reproduced without written permission.",
      "Customers may use content for personal reference only and may not attempt to copy or replicate product designs or branding.",
    ],
  },
  {
    title: "11. Policy Changes",
    points: [
      "Sayali Creations reserves the right to update or modify these Terms at any time without prior notice.",
      "Changes will be effective immediately upon posting on the website. Users are encouraged to review this page regularly.",
      "Continued use of the website after updates indicates acceptance of the revised terms.",
    ],
  },
  {
    title: "12. Governing Law",
    points: [
      "All content on this website, including images, text, and designs, belongs to Sayali Creations and cannot be reproduced without written permission.",
      "Any disputes, claims, or controversies arising out of or in connection with these Terms, the use of the website, or transactions with Sayali Creations shall be subject to the exclusive jurisdiction of the courts of India.",
      "Both parties agree to make reasonable efforts to resolve any disputes amicably through mediation or alternative dispute resolution before pursuing legal action.",
    ],
  },
];

export default function TermsConditionsPage() {
  return (
    <main className="terms-page">
      <section className="terms-hero">
        <div className="terms-hero-content">
          <span className="terms-eyebrow">
            SAYLI CREATIONS
          </span>
          <h1>Terms & Conditions</h1>
          <div className="terms-divider">
            <span />
          </div>
          <p>
            Please read our terms and conditions
            carefully before using our website.
          </p>
        </div>
      </section>

      <section className="terms-content-section">
        <div className="terms-content-container">

          <div className="terms-introduction">
            <h2>Welcome to Sayali Creations</h2>
            <p>
              Welcome to Sayali Creations (“we”, “us”,
              “our”). These Terms & Conditions govern
              your access to and use of the Website,
              including all content, features, products,
              and services offered through the platform.
            </p>
          </div>

          <div className="terms-sections">
            {termsSections.map((section, index) => (
              <article
                className="terms-section"
                key={section.title}
              >
                <div className="terms-section-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="terms-section-body">
                  <h2>{section.title}</h2>
                  <ul>
                    {section.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>
    </main>
  );
}
