import type {  Product } from "../data/products";
import { products } from "../data/products";
import { ProductCard } from "./ProductCard";

type Props = {
  onQuickView: (product: Product) => void;
};

export function ProductGrid({ onQuickView }: Props) {
  return (
    <div
      className="grid gap-6 p-6"
      style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
      ))}
    </div>
  );
}