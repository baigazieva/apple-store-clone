import type { Product } from "../data/products";

type Props = {
  product: Product;
  onQuickView: (product: Product) => void;
};

export function ProductCard({ product, onQuickView }: Props) {
  return (
    <div className="rounded-xl border border-gray-200 p-4 flex flex-col gap-3 hover:shadow-md transition-shadow">
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        className="w-full aspect-square object-cover rounded-lg"
      />
      <div>
        <h3 className="font-medium text-gray-900">{product.name}</h3>
        <p className="text-sm text-gray-600">From ${product.basePrice}</p>
      </div>
      <button
        onClick={() => onQuickView(product)}
        className="mt-auto rounded-full border border-gray-900 px-4 py-2 text-sm font-medium hover:bg-gray-900 hover:text-white transition-colors"
      >
        Quick view
      </button>
    </div>
  );
}