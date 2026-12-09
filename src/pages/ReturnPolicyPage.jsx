import "../assets/css/ShippingPolicyPage.css";

const returnSections = [
  {
    title: "1. Return Window",
    points: [
      "Customers may initiate a return within a specific period (usually 7–15 days) from the delivery date.",
      "The return window starts from the date the product is delivered to the customer.",
      "Returns requested after this period may not be accepted.",
    ],
  },
  {
    title: "2. Return Eligibility",
    intro: "Products must meet all of the following conditions to be eligible for return:",
    points: [
      "Unused and unworn",
      "In original condition, without damage or alterations",
      "With all original tags, labels, and packaging intact",
      "Not showing signs of misuse, wear, or tampering",
    ],
  },
  {
    title: "3. Non-Returnable Items",
    points: [
      "Customized, personalized, or final-sale products may not be eligible for returns.",
      "Certain limited-time offers, clearance items, or gift card purchases may also be excluded.",
    ],
  },
  {
    title: "4. Return Request",
    points: [
      "To initiate a return, contact Sayali Creations customer support within the return window.",
      "Provide your order details, reason for return, and any supporting photographs if requested.",
      "Only approved return requests will be accepted; unauthorized returns may be rejected.",
    ],
  },
  {
    title: "5. Return Shipping",
    points: [
      "Return shipping costs are generally borne by the customer unless the product received was damaged, defective, or incorrect.",
      "For damaged or incorrect items, Sayali Creations may provide prepaid return shipping or reimburse the cost of return.",
      "Customers are advised to use a secure shipping method that provides tracking and insurance for the returned product.",
    ],
  },
  {
    title: "6. Inspection & Processing",
    points: [
      "Returned items will be inspected upon receipt to ensure they meet the return eligibility criteria.",
      "Refunds or exchanges will only be processed after successful inspection.",
      "Any missing components, accessories, or damaged items may result in partial or rejected refunds.",
    ],
  },
  {
    title: "7. Refund Timeline",
    points: [
      "Once the return is approved, refunds are usually processed within 7–14 business days.",
      "Refunds will be issued to the original payment method unless otherwise agreed upon.",
      "Delays may occur due to bank or payment gateway processing times.",
    ],
  },
  {
    title: "8. Exchanges",
    points: [
      "Exchanges are subject to product availability.",
      "If the requested replacement item is unavailable, a refund may be issued instead.",
    ],
  },
  {
    title: "9. Customer Support",
    points: [
      "For assistance with returns, exchanges, or refunds, customers can contact Sayali Creations via email, phone, or the website contact form.",
      "Our support team will guide you through the return process and provide any necessary instructions or documentation.",
    ],
  },
];

export default function ReturnPolicyPage() {
  return (
    <main className="sp-page">
      <section className="sp-hero">
        <span className="sp-eyebrow">SAYLI CREATIONS</span>
        <h1>Return Policy</h1>
        <div className="sp-divider">
          <span />
        </div>
        <p>
          Please read our return policy carefully before making a purchase.
        </p>
      </section>

      <section className="sp-container">
        <div className="sp-intro">
          <h2>Our Promise</h2>
          <p>
            We want you to love your purchase! If you are unhappy, here’s how
            returns work:
          </p>
        </div>

        {returnSections.map((section, index) => (
          <article className="sp-section" key={section.title}>
            <span className="sp-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="sp-body">
              <h3>{section.title}</h3>
              {section.intro && <p>{section.intro}</p>}
              {section.points.map((point, i) => (
                <p key={i}>{point}</p>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}