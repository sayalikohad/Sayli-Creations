import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

import welcomeKit from "../assets/images/welcome-kit.webp";
import horseStatue from "../assets/images/horse-statue.webp";
import ganeshaMurti from "../assets/images/ganesha-murti.webp";

const products = [
  {
    id: 1,
    name: "Welcome Kits",
    image: welcomeKit,
    price: "$ 249.00",
    link: "/corporate",
  },
  {
    id: 2,
    name: "Horse Statue",
    image: horseStatue,
    price: "$ 249.00",
    link: "/home-decor",
  },
  {
    id: 3,
    name: "Lord Ganesha Murti",
    image: ganeshaMurti,
    price: "$ 249.00",
    link: "/gifting",
  },
];

export default function Collection() {
  return (
    <section className="collection-section">
      <div className="collection-container">

        {/* Left Content */}
        <div className="collection-content">
          <h2 className="collection-heading">Our Collection</h2>

          <p className="collection-description">
            Premium gifting solutions crafted to celebrate
            relationships, milestones, and meaningful
            corporate moments.
          </p>

          <Link to="/gifting" className="collection-see-more">
            See More
          </Link>
        </div>

        {/* Product Cards */}
        <div className="collection-products">
          {products.map((product) => (
            <article key={product.id} className="collection-card">

              <div className="collection-image-wrapper">
                <Link to={product.link} className="collection-image-link">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="collection-image"
                    loading="lazy"
                  />
                </Link>

                <Link
                  to={product.link}
                  className="collection-bag"
                  aria-label={`Explore ${product.name}`}
                >
                  <ShoppingBag size={16} strokeWidth={2} />
                </Link>
              </div>

              <Link to={product.link} className="collection-product-name">
                {product.name}
              </Link>

              <div className="collection-price">{product.price}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}