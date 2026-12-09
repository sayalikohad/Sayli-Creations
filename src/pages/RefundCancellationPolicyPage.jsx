import "../assets/css/ShippingPolicyPage.css";

const refundSections = [
  {
    title: "1. Order Cancellation",
    points: [
      "Orders can be canceled before they are shipped.",
      "Once shipped, cancellations are not accepted and must be treated as a return.",
      "Customers must notify Sayali Creations as soon as possible if they wish to cancel an order.",
      "Certain promotional, clearance, or pre-order items may have restricted cancellation options.",
    ],
  },
  {
    title: "2. Refund Eligibility",
    points: [
      "Refunds are issued only if the returned item meets the Return Policy conditions.",
      "If the product is damaged, defective, incorrect, or missing parts, a refund will be processed.",
      "Items returned outside the allowed return period or not meeting eligibility criteria may not qualify for a refund.",
    ],
  },
  {
    title: "3. Refund Method",
    points: [
      "Refunds are typically issued to the original payment method used for purchase.",
      "In cases where the original payment method is unavailable, an alternative refund method may be agreed upon with the customer.",
      "Refunds will include the product cost only; any shipping or handling fees may be deducted unless the return was due to a company error.",
    ],
  },
  {
    title: "4. Refund Timeline",
    points: [
      "Once the return is approved, refunds are processed within a standard timeline (usually 7–14 business days after approval).",
      "Bank or payment gateway processing times may cause additional delays.",
      "Customers will be notified via email once the refund has been processed.",
    ],
  },
  {
    title: "5. Partial Refunds",
    points: [
      "If only part of the order is returned, refunds will be issued proportionally for the returned items.",
      "Any discounts applied on the original order may be recalculated proportionally.",
    ],
  },
  {
    title: "6. Non-Refundable Fees",
    points: [
      "Shipping charges, service fees, or cancellation fees (if applicable) might be deducted from the refund amount depending on the reason for cancellation.",
      "Refunds do not include any gift card, promotional, or third-party charges unless stated otherwise.",
    ],
  },
  {
    title: "7. Exchanges",
    points: [
      "Exchanges are subject to product availability.",
      "If a replacement product is unavailable, a refund will be processed instead.",
    ],
  },
  {
    title: "8. Customer Support",
    points: [
      "For assistance with refunds, cancellations, or exchanges, customers can contact Sayali Creations via email, phone, or website contact form.",
      "The support team will provide guidance and track the status of the request until resolution.",
    ],
  },
];

export default function RefundCancellationPolicyPage() {
  return (
    <main className="sp-page">
      <section className="sp-hero">
        <span className="sp-eyebrow">SAYLI CREATIONS</span>
        <h1>Refund &amp; Cancellation Policy</h1>
        <div className="sp-divider">
          <span />
        </div>
        <p>
          Please read our refund and cancellation policy carefully before
          placing an order.
        </p>
      </section>

      <section className="sp-container">
        <div className="sp-intro">
          <h2>Refunds &amp; Cancellations at Sayali Creations</h2>
          <p>
            This policy explains how order cancellations and refunds are
            handled on the Sayali Creations website.
          </p>
        </div>

        {refundSections.map((section, index) => (
          <article className="sp-section" key={section.title}>
            <span className="sp-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="sp-body">
              <h3>{section.title}</h3>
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