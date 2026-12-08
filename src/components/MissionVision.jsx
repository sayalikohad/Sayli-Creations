export default function MissionVision() {
  const items = [
    {
      id: 1,
      title: "Our Mission",
      description:
        "To transform every celebration into an unforgettable experience through exquisite trousseau and gift packaging. We are committed to delivering creativity, quality, and emotional value in every project—making moments more meaningful and memories more beautiful.",
    },
    {
      id: 2,
      title: "Our Vision",
      description:
        "To be the most trusted and creative gifting partner across India, setting new standards in trousseau packaging and personalized gifting. We aspire to touch millions of lives by making every gift a cherished memory and every celebration extraordinary.",
    },
  ];

  return (
    <section className="mission-vision-section">
      <div className="mission-vision-container">
        <div className="mission-vision-intro">
          <h2 className="mission-vision-heading">Our Mission & Vision</h2>
          <p className="mission-vision-subtitle">
            Guided by purpose, driven by passion
          </p>
        </div>

        <div className="mission-vision-grid">
          {items.map((item) => (
            <article key={item.id} className="mission-card">
              <div className="mission-card-circle" aria-hidden="true" />

              <h3 className="mission-card-title">{item.title}</h3>

              <p className="mission-card-description">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}