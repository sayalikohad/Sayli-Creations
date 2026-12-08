
import GiftingProducts from "../components/GiftingProducts";

import giftingBanner from "../assets/images/gifting-banner.webp";

export default function GiftingPage() {
  return (
    <main className="gifting-page">

      {/* ==================================
          GIFTING HERO BANNER
      ================================== */}

      <section className="gifting-hero">

        <img
          src={giftingBanner}
          alt="Sayli Creations Premium Gifting Collection"
          className="gifting-hero-image"
          loading="eager"
          fetchPriority="high"
        />

      </section>

      {/* ==================================
          GIFTING PRODUCTS
      ================================== */}

      <GiftingProducts />

    </main>
  );
}
