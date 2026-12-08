import HomeDecorProducts from "./HomeDecorProducts";

const corporateProducts = [
  {
    id: 201,
    name: "Premium Desk Organizer",
    image: "corporate-gift-1.png",
    description:
      "Elegant desk accessory designed for a modern and organized workspace.",
  },
  {
    id: 202,
    name: "Classic Leather Notebook",
    image: "corporate-gift-2.png",
    description:
      "Stylish leather notebook perfect for daily planning and journaling.",
  },
  {
    id: 203,
    name: "Minimal Coffee Mug",
    image: "corporate-gift-3.png",
    description:
      "Modern ceramic mug crafted for a warm and sophisticated coffee experience.",
  },
  {
    id: 204,
    name: "Luxury Travel Bag",
    image: "corporate-gift-4.png",
    description:
      "Premium travel bag combining elegance, durability, and functionality.",
  },
  {
    id: 205,
    name: "Designer Key Holder",
    image: "corporate-gift-5.png",
    description:
      "Compact and stylish key holder for everyday convenience.",
  },
  {
    id: 206,
    name: "Modern Metal Flask",
    image: "corporate-gift-6.png",
    description:
      "Sleek metal flask with a contemporary and premium finish.",
  },
  {
    id: 207,
    name: "Executive Umbrella",
    image: "corporate-gift-7.png",
    description:
      "Elegant umbrella designed for style, comfort, and all-weather protection.",
  },
  {
    id: 208,
    name: "Classic Duffel Bag",
    image: "corporate-gift-8.png",
    description:
      "Spacious and stylish duffel bag perfect for travel and everyday use.",
  },
];

export default function CorporateProducts() {
  return (
    <HomeDecorProducts
      productIds={corporateProducts.map((product) => product.id)}
      additionalProducts={corporateProducts}
      title="Corporate Gifts"
      subtitle="Thoughtfully curated gifts for employees, clients, and every milestone."
    />
  );
}
