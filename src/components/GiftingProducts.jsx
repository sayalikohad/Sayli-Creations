
import HomeDecorProducts from "./HomeDecorProducts";

const additionalProducts = [
  {
    id: 101,
    name: "Artisan Woven Accent Basket",
    image: "artisan-woven-basket.webp",
    description:
      "A uniquely handcrafted decorative basket featuring an intricate open-weave pattern.",
  },
  {
    id: 102,
    name: "Sacred Cow & Calf Decorative Showpiece",
    image: "sacred-cow-calf.webp",
    description:
      "An elegantly crafted decorative showpiece featuring a sacred cow and calf design.",
  },
];

const giftingProductIds = [
  33, 32, 31, 30, 29, 28, 27,
  26, 25, 23, 24, 21, 22, 8,
  7, 6, 101, 5, 4, 20, 102,
  19, 18, 3, 2, 17, 16, 14,
];

export default function GiftingProducts() {
  return (
    <HomeDecorProducts
      productIds={giftingProductIds}
      additionalProducts={additionalProducts}
    />
  );
}
