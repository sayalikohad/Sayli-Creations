
import HomeDecorProducts from "../components/HomeDecorProducts";

import homeDecorBanner from "../assets/images/home-decor-banner.webp";

export default function HomeDecorPage() {
  return (
    <main className="home-decor-page">

      {/* ==================================
          HOME DECOR HERO BANNER
      ================================== */}

      <section className="home-decor-hero">

        <img
          src={homeDecorBanner}
          alt="Decorate Your Home, Elevate Your Life"
          className="home-decor-hero-image"
          loading="eager"
          fetchPriority="high"
        />

      </section>

      {/* ==================================
          OUR PRODUCTS SECTION
      ================================== */}

      <HomeDecorProducts />

    </main>
  );
}
