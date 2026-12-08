
const contactSpheres = [
  {
    id: 1,
    title: "Multispeciality",
    subtitle: "Hospitals",
    description:
      "Healthcare institutions seeking premium corporate gifting solutions",
  },
  {
    id: 2,
    title: "Builders &",
    subtitle: "Developers",
    description:
      "Real estate professionals celebrating project milestones",
  },
  {
    id: 3,
    title: "Architects & Interior",
    subtitle: "Designers",
    description:
      "Design professionals with an eye for elegant presentation",
  },
  {
    id: 4,
    title: "Event",
    subtitle: "Planners",
    description:
      "Event coordinators creating unforgettable moments",
  },
  {
    id: 5,
    title: "Resident",
    subtitle: "Owners",
    description:
      "Individuals celebrating life's special moments",
  },
];

export default function ContactSphere() {
  return (
    <section className="contact-sphere-section">

      <div className="contact-sphere-container">

        {/* Section Heading */}

        <div className="about-section-intro">

          <h2 className="about-pill-heading">
            Our Contact Sphere
          </h2>

          <p className="about-section-subtitle">
            Trusted by diverse clients across multiple
            industries
          </p>

        </div>

        {/* Contact Sphere Grid */}

        <div className="contact-sphere-grid">

          {contactSpheres.map((item) => (

            <article
              key={item.id}
              className="sphere-card"
            >

              <div className="sphere-card-heading">

                {/* Green Circle */}

                <div
                  className="sphere-circle"
                  aria-hidden="true"
                />

                {/* Industry Name */}

                <h3 className="sphere-title">
                  {item.title}
                  <br />
                  {item.subtitle}
                </h3>

              </div>

              {/* Description */}

              <p className="sphere-description">
                {item.description}
              </p>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}
