import WeddingsProducts from "../components/WeddingsProducts";
import weddingsBanner from "../assets/images/weddings-banner.png";

export default function WeddingsPage() {
  return (
    <main className="weddings-page">
      <section className="weddings-hero">
        <img
          src={weddingsBanner}
          alt="Thoughtfully curated wedding gifts and celebration hampers"
          className="weddings-hero-image"
          loading="eager"
          fetchPriority="high"
        />
      </section>

      <WeddingsProducts />
    </main>
  );
}
