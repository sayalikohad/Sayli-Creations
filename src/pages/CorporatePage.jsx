import CorporateProducts from "../components/CorporateProducts";
import corporateBanner from "../assets/images/corporate-banner.png";

export default function CorporatePage() {
  return (
    <main className="corporate-page">
      <section className="corporate-hero">
        <img
          src={corporateBanner}
          alt="Corporate gifts for employees, clients, and special occasions"
          className="corporate-hero-image"
          loading="eager"
          fetchPriority="high"
        />
      </section>

      <CorporateProducts />
    </main>
  );
}
