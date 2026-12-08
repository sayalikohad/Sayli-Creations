
const features = [
  {
    id: 1,
    title: "Creative Gift",
    subtitle: "Styling",
    description:
      "Innovative and artistic approaches to gift presentation",
  },
  {
    id: 2,
    title: "Custom",
    subtitle: "Packaging",
    description:
      "Tailored solutions that reflect your unique vision",
  },
  {
    id: 3,
    title: "Bulk Order",
    subtitle: "Management",
    description:
      "Efficient handling of large-scale corporate requirements",
  },
  {
    id: 4,
    title: "Theme-Based",
    subtitle: "Presentation",
    description:
      "Cohesive designs that match any occasion or theme",
  },
  {
    id: 5,
    title: "Attention to",
    subtitle: "Detail",
    description:
      "Meticulous care in every aspect of our craft",
  },
  {
    id: 6,
    title: "Quality",
    subtitle: "Craftsmanship",
    description:
      "Premium materials and expert execution",
  },
];

export default function GiftingFeatures() {
  return (
    <section className="gifting-features-section">

      <div className="gifting-features-container">

        {/* Section Heading */}

        <div className="gifting-features-intro">

          <h2 className="gifting-features-heading">
            Our Contact Sphere
          </h2>

          <p className="gifting-features-subtitle">
            Trusted by diverse clients across multiple
            industries
          </p>

        </div>

        {/* Features Grid */}

        <div className="gifting-features-grid">

          {features.map((feature) => (

            <article
              key={feature.id}
              className="gifting-feature-card"
            >

              {/* Circle and Title */}

              <div className="gifting-feature-header">

                <div
                  className="gifting-feature-circle"
                  aria-hidden="true"
                />

                <h3 className="gifting-feature-title">
                  {feature.title}
                  <br />
                  {feature.subtitle}
                </h3>

              </div>

              {/* Description */}

              <p className="gifting-feature-description">
                {feature.description}
              </p>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}
