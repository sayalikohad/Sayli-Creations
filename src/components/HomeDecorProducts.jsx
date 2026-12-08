
import { useState } from "react";
import { Heart } from "lucide-react";

// Automatically import available product images
const productImages = import.meta.glob(
  "../assets/images/*.{webp,png,jpg}",
  {
    eager: true,
    import: "default",
  }
);

/* =========================================
   ORIGINAL WEBSITE PRODUCTS
========================================= */

const products = [
  {
    id: 1,
    name: "Royal Camel Decorative Artifact",
    image: "royal-camel.webp",
    description: "A beautifully crafted decorative camel showpiece featuring intricate traditional detailing.",
  },
  {
    id: 2,
    name: "Royal Hammered Metal Serving Tray",
    image: "hammered-tray.webp",
    description: "An elegant rectangular serving tray crafted with a premium hammered metal finish.",
  },
  {
    id: 3,
    name: "Elegant Silver Bowl with Leaf Base",
    image: "silver-bowl.webp",
    description: "A premium decorative silver-finish bowl featuring a textured body, elegant lid knob.",
  },
  {
    id: 4,
    name: "Divine Ganesha Decorative Sculpture",
    image: "divine-ganesha.webp",
    description: "An artistic Lord Ganesha showpiece beautifully placed within protective hands symbolizing blessings.",
  },
  {
    id: 5,
    name: "Eternal Bond Abstract Sculpture",
    image: "decor-product-5.webp",
    description: "A modern artistic sculpture featuring an abstract human couple design integrated with a contemporary vase.",
  },
  {
    id: 6,
    name: "Handwoven Boho Macramé Tote Bag",
    image: "decor-product-6.webp",
    description: "A beautifully handcrafted boho-style tote bag made with intricate woven rope detailing and circular.",
  },
  {
    id: 7,
    name: "Decorative Silver Elephant Figurine Set",
    image: "decor-product-7.webp",
    description: "An elegant collection of intricately crafted silver elephant figurines showcasing.",
  },
  {
    id: 8,
    name: "Antique Golden Decorative Lantern Set",
    image: "decor-product-8.webp",
    description: "A luxurious set of intricately designed golden decorative lanterns featuring elegant perforated.",
  },
  {
    id: 9,
    name: "Royal Elephant Heritage Trinket Box",
    image: "decor-product-9.webp",
    description: "An exquisitely crafted decorative trinket box featuring antique silver detailing.",
  },
  {
    id: 10,
    name: "Rustic Branch Glass Candle Holders",
    image: "decor-product-10.webp",
    description: "A sophisticated pair of glass candle holders featuring artistic branch-inspired metallic bases.",
  },
  {
    id: 11,
    name: "Vintage Crystal Pedestal Bowl",
    image: "decor-product-11.webp",
    description: "An elegant crystal pedestal bowl featuring a ribbed glass design and timeless craftsmanship.",
  },
  {
    id: 12,
    name: "Royal Silver Decorative Serving Box",
    image: "decor-product-12.webp",
    description: "A luxurious round decorative serving box featuring intricate silver detailing, elegant mirror accents.",
  },
  {
    id: 13,
    name: "Luxury Gold Storage Box Set",
    image: "decor-product-13.webp",
    description: "Gold storage boxes with modern ribbed textures.",
  },
  {
    id: 14,
    name: "Modern Luxe Decorative Vase Collection",
    image: "decor-product-14.webp",
    description: "A stylish collection of contemporary decorative vases featuring soft pastel tones.",
  },
  {
    id: 15,
    name: "Royal Elephant Accent Stool",
    image: "decor-product-15.webp",
    description: "A handcrafted decorative stool featuring an artistic elephant-inspired design with rich wooden tones.",
  },
  {
    id: 16,
    name: "Handcrafted Floral Wooden Accent Stool",
    image: "decor-product-16.webp",
    description: "A beautifully handcrafted accent stool featuring intricate floral and ornamental artwork.",
  },
  {
    id: 17,
    name: "Crystal Apple Decorative Showpiece Set",
    image: "decor-product-17.webp",
    description: "An elegant decorative set featuring crystal-crafted apple sculptures with delicate leaf.",
  },
  {
    id: 18,
    name: "Traditional Peacock Diya with Hanging Bells",
    image: "decor-product-18.webp",
    description: "An intricately crafted decorative diya featuring an elegant peacock-inspired design with hanging bells.",
  },
  {
    id: 19,
    name: "Royal Peacock Decorative Bowl",
    image: "decor-product-19.webp",
    description: "An elegantly crafted peacock-shaped decorative bowl featuring intricate detailing and a graceful.",
  },
  {
    id: 20,
    name: "Elephant Heritage Decorative Bowl",
    image: "decor-product-20.webp",
    description: "A beautifully handcrafted decorative bowl supported by an intricately detailed elephant.",
  },
  {
    id: 21,
    name: "Vintage Bird Lantern Décor Set",
    image: "decor-product-21.webp",
    description: "An elegant pair of intricately crafted metal lanterns featuring delicate cutwork patterns.",
  },
  {
    id: 22,
    name: "Ornate Bird Lantern Collection",
    image: "decor-product-22.webp",
    description: "A beautifully crafted set of decorative lanterns featuring intricate geometric cutwork patterns and charming bird.",
  },
  {
    id: 23,
    name: "Vintage Silver Serving Basket with Lid",
    image: "decor-product-23.webp",
    description: "A beautifully designed silver serving basket featuring intricate ornamental detailing elegant raised legs.",
  },
  {
    id: 24,
    name: "Royal Silver Serving Tray with Lid",
    image: "decor-product-24.webp",
    description: "An elegant handcrafted serving tray featuring intricate silver detailing, a decorative handle.",
  },
  {
    id: 25,
    name: "Regal Silver Covered Serving Tray",
    image: "decor-product-25.webp",
    description: "A luxurious silver serving tray featuring intricate embossed detailing, an elegant carrying handle .",
  },
  {
    id: 26,
    name: "Luxury Silver Serving Set",
    image: "decor-product-26.webp",
    description: "An elegant silver serving set featuring beautifully textured containers with decorative lids.",
  },
  {
    id: 27,
    name: "Golden Filigree Decorative Lantern Set",
    image: "decor-product-27.webp",
    description: "A charming set of decorative golden lanterns featuring intricate perforated patterns and elegant hanging.",
  },
  {
    id: 28,
    name: "Golden Turtle Decorative Accent",
    image: "decor-product-28.webp",
    description: "A beautifully crafted decorative turtle featuring an intricate openwork shell design.",
  },
  {
    id: 29,
    name: "Golden Tortoise Decorative Showpiece",
    image: "decor-product-29.webp",
    description: "A beautifully designed decorative tortoise featuring an elegant openwork shell and a luxurious golden.",
  },
  {
    id: 30,
    name: "Luxury Hammered Jar & Tray Collection",
    image: "decor-product-30.webp",
    description: "An elegant decorative set featuring hammered-finish storage jars paired with a beautifully.",
  },
  {
    id: 31,
    name: "Elegant Metallic Jar & Basket Collection",
    image: "decor-product-31.webp",
    description: "A sophisticated decorative set featuring hammered-finish metallic storage jars paired with an intricately.",
  },
  {
    id: 32,
    name: "Royal Crystal Bowl & Gold Accent Tray Set",
    image: "decor-product-32.webp",
    description: "An exquisite decorative set featuring a beautifully textured crystal bowl paired with an elegant gold.",
  },
  {
    id: 33,
    name: "Regal Gold Crystal Serving Bowl Set",
    image: "decor-product-33.webp",
    description: "A luxurious decorative serving set featuring an intricately textured crystal bowl.",
  },
];

/* =========================================
   REPEATED LOTUS CARDS FROM LIVE WEBSITE
========================================= */

// Change to false to hide repeated Lotus cards.
const showRepeatedLotusCards = false;

const lotusProducts = Array.from(
  { length: 12 },
  (_, index) => ({
    id: 34 + index,
    name: "Lotus Glow Table Lamp",
    image: `decor-product-${34 + index}.webp`,
    description:
      "Lotus-inspired lighting for a warm and elegant ambience.",
  })
);

const allProducts = showRepeatedLotusCards
  ? [...products, ...lotusProducts]
  : products;

/* =========================================
   REUSABLE PRODUCT CARD
========================================= */

function ProductCard({ product }) {
  const [isLiked, setIsLiked] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const image =
    productImages[
      `../assets/images/${product.image}`
    ];

  return (
    <article
      className={`decor-product-card ${
        isExpanded ? "decor-card-expanded" : ""
      }`}
    >

      {/* Product Image */}

      <div className="decor-product-image-wrapper">

        {image ? (
          <img
            src={image}
            alt={product.name}
            className="decor-product-image"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="decor-image-placeholder">

            <span>Product Image</span>

            <small>{product.image}</small>

          </div>
        )}

      </div>

      {/* Wishlist Button */}

      <button
        type="button"
        className={`decor-wishlist-button ${
          isLiked ? "wishlist-active" : ""
        }`}
        onClick={() => setIsLiked((prev) => !prev)}
        aria-label={`Wishlist ${product.name}`}
        aria-pressed={isLiked}
      >
        <Heart
          size={20}
          strokeWidth={1.8}
          fill={isLiked ? "currentColor" : "none"}
        />
      </button>

      {/* Animated Content Panel */}

      <div className="decor-product-content">

        <h3 className="decor-product-title">

          <button
            type="button"
            className="decor-product-title-button"
            onClick={() =>
              setIsExpanded((prev) => !prev)
            }
            aria-expanded={isExpanded}
          >
            {product.name}
          </button>

        </h3>

        {/* Description Hover Animation */}

        <div className="decor-product-details">

          <div className="decor-product-details-inner">

            <p className="decor-product-description">
              {product.description}
            </p>

          </div>

        </div>

      </div>

    </article>
  );
}

/* =========================================
   MAIN PRODUCTS SECTION
========================================= */

export default function HomeDecorProducts({
  productIds,
  additionalProducts = [],
  title = "Our Products",
  subtitle = "Crafting elegance with creativity and tradition — bringing beautifully curated décor, gifts, and handcrafted creations that make every celebration truly special.",
} = {}) {
  const productCatalogue = [...products, ...additionalProducts];
  const productList = productIds
    ? productIds
        .map((id) =>
          productCatalogue.find((product) => product.id === id)
        )
        .filter(Boolean)
    : allProducts;

  return (
    <section
      className="decor-products-section"
      id="decor-products"
    >

      <div className="decor-products-container">

        {/* Section Heading */}

        <div className="decor-products-intro">

          <h2 className="decor-products-heading">
            {title}
          </h2>

          <p className="decor-products-subtitle">
            {subtitle}
          </p>

        </div>

        {/* All Product Cards */}

        <div className="decor-products-grid">

          {productList.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </div>

    </section>
  );
}
