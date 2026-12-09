import "../assets/css/ShippingPolicyPage.css";

const shippingSections = [
  {
    title: "1. Order Processing",
    points: [
      "Orders are typically processed within 1–3 business days after payment confirmation.",
      "Processing times may be longer during peak seasons, holidays, or special promotions.",
      "Customers will receive a confirmation email once their order has been successfully processed.",
    ],
  },
  {
    title: "2. Shipping Charges",
    points: [
      "Shipping charges are calculated based on order value, weight, and delivery location.",
      "Free shipping offers may be available on orders above a certain value and will be displayed at checkout.",
      "Additional handling or packaging fees may apply for large or fragile items.",
    ],
  },
  {
    title: "3. Delivery Time",
    points: [
      "Standard delivery times are estimates and may vary due to courier performance, public holidays, extreme weather, or remote locations.",
      "Estimated delivery times start from the date of dispatch, not the date of order placement.",
      "Customers are encouraged to track their shipment for more accurate delivery estimates.",
    ],
  },
  {
    title: "4. Tracking",
    points: [
      "Customers will receive a tracking number via email or SMS once the order has shipped.",
      "Tracking information allows customers to monitor the shipment status until delivery.",
      "Sayali Creations is not responsible for delays once the package is in the courier’s possession.",
    ],
  },
  {
    title: "5. Shipping Restrictions",
    points: [
      "Sayali Creations is not responsible for delivery delays due to incorrect address details, customs clearance, or issues caused by third-party couriers.",
      "Delivery may not be available to certain remote or restricted areas.",
      "Customers are responsible for providing accurate delivery information to ensure timely delivery.",
    ],
  },
  {
    title: "6. International Shipping",
    points: [
      "International shipments, if applicable, may incur customs duties, import taxes, or additional charges payable by the customer.",
      "Delivery timelines for international orders may be longer due to customs processing.",
      "Customers are responsible for compliance with local import regulations.",
    ],
  },
  {
    title: "7. Lost or Damaged Shipments",
    points: [
      "In the rare case of a lost or damaged shipment, customers should contact Sayali Creations customer support immediately.",
      "Claims for lost or damaged shipments are subject to verification with the courier and may require photographic evidence of the packaging or product.",
    ],
  },
  {
    title: "8. Contact for Shipping Queries",
    points: [
      "For any queries regarding shipping, tracking, or delivery delays, customers can reach out to our support team via email, phone, or website contact form.",
      "Sayali Creations will make reasonable efforts to assist in resolving shipping issues promptly.",
    ],
  },
];

export default function ShippingPolicyPage() {
  return (
    <main className="sp-page">
      <section className="sp-hero">
        <span className="sp-eyebrow">SAYLI CREATIONS</span>
        <h1>Shipping Policy</h1>
        <div className="sp-divider">
          <span />
        </div>
        <p>
          Please read our shipping policy carefully before placing an order
          on our website.
        </p>
      </section>

      <section className="sp-container">
        <div className="sp-intro">
          <h2>Shipping at Sayali Creations</h2>
          <p>
            This Shipping Policy explains how orders placed on the Sayali
            Creations website are processed, shipped, and delivered to you.
          </p>
        </div>

        {shippingSections.map((section, index) => (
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