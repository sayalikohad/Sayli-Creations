import HomeDecorProducts from "./HomeDecorProducts";

const weddingProducts = [
  {
    id: 301,
    name: "Elegant Metallic Jar & Basket Collection",
    image: "wedding-product-01.png",
    description:
      "A sophisticated set of hammered-finish metallic jars paired with a decorative basket.",
  },
  {
    id: 302,
    name: "Handcrafted Floral Wooden Accent Stool",
    image: "wedding-product-02.png",
    description:
      "A beautifully handcrafted accent stool featuring intricate floral and ornamental artwork.",
  },
  {
    id: 303,
    name: "Traditional Festive Pooja & Decorative Hamper",
    image: "wedding-product-03.png",
    description:
      "A thoughtfully curated hamper featuring traditional decorative elements and handcrafted diyas.",
  },
  {
    id: 304,
    name: "Floral Pearl Decorative Mirror Tray",
    image: "wedding-product-04.png",
    description:
      "A decorative mirror tray adorned with elegant pearl detailing and delicate floral accents.",
  },
  {
    id: 305,
    name: "Premium Festive Saree Gift Hamper",
    image: "wedding-product-05.png",
    description:
      "A curated festive gift hamper featuring an elegant saree with floral presentation.",
  },
  {
    id: 307,
    name: "Elegant Bridal Saree Gift Hamper",
    image: "wedding-product-06.png",
    description:
      "A beautifully arranged premium saree hamper featuring an intricately embroidered saree.",
  },
  {
    id: 308,
    name: "Traditional Saree Celebration Gift Hamper",
    image: "wedding-product-07.png",
    description:
      "A festive gift hamper with an elegant traditional saree and floral presentation.",
  },
  {
    id: 309,
    name: "Luxury Floral Celebration Gift Hamper",
    image: "wedding-product-08.png",
    description:
      "A premium gift hamper featuring elegant styling and delicate floral arrangements.",
  },
  {
    id: 310,
    name: "Premium Festive Gift Hamper",
    image: "wedding-product-09.png",
    description:
      "A thoughtfully curated hamper with elegant fabric styling and decorative embellishments.",
  },
  {
    id: 314,
    name: "Royal Ethnic Bridal Gift Ensemble",
    image: "wedding-product-10.png",
    description:
      "A luxurious traditional gift presentation featuring an intricately embroidered ethnic outfit.",
  },
  {
    id: 315,
    name: "Royal Floral Decorative Tray Collection",
    image: "wedding-product-11.png",
    description:
      "An elegant collection of trays with intricate metallic detailing and vibrant floral artwork.",
  },
  {
    id: 316,
    name: "Royal Gold Mesh Serving Tray Set",
    image: "wedding-product-12.png",
    description:
      "A luxurious serving set featuring a gold mesh tray paired with matching accents.",
  },
  {
    id: 318,
    name: "Royal Peacock & Elephant Bell Stand",
    image: "wedding-product-13.png",
    description:
      "An exquisitely crafted decorative stand featuring a peacock finial and hanging bells.",
  },
  {
    id: 322,
    name: "Luxury Silver Serving Set",
    image: "wedding-product-14.png",
    description:
      "An elegant silver serving set featuring textured containers with decorative lids.",
  },
  {
    id: 323,
    name: "Vintage Silver Serving Basket with Lid",
    image: "wedding-product-15.png",
    description:
      "A silver serving basket featuring intricate ornamental detailing and elegant raised legs.",
  },
  {
    id: 325,
    name: "Handwoven Rustic Storage Basket",
    image: "wedding-product-16.png",
    description:
      "A handcrafted storage basket featuring an open-weave natural rope design.",
  },
  {
    id: 326,
    name: "Artisan Woven Accent Basket",
    image: "wedding-product-17.png",
    description:
      "A uniquely handcrafted decorative basket featuring an intricate open-weave pattern.",
  },
  {
    id: 327,
    name: "Royal Silver Decorative Serving Box",
    image: "wedding-product-18.png",
    description:
      "An elegant decorative serving box featuring intricate silver craftsmanship and a mirrored lid.",
  },
  {
    id: 329,
    name: "Regal Peacock Decorative Serving Bowl",
    image: "wedding-product-19.png",
    description:
      "An exquisite decorative serving bowl featuring a majestic peacock centerpiece.",
  },
];

export default function WeddingsProducts() {
  return (
    <HomeDecorProducts
      productIds={weddingProducts.map((product) => product.id)}
      additionalProducts={weddingProducts}
      title="Wedding Gifts & Favors"
      subtitle="Thoughtfully curated hampers, keepsakes, and celebration gifts for every special moment."
    />
  );
}
