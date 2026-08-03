import { useState } from "react";
import type { Product } from "../data/products";

type Props = {
  product: Product;
  onAddToCart: (product: Product, colorName: string, storageSize: string) => void;
};

export function ProductConfigurator({ product, onAddToCart }: Props) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedStorage, setSelectedStorage] = useState(product.storageOptions[0].size);

  const storageDelta =
    product.storageOptions.find((s) => s.size === selectedStorage)?.priceDelta ?? 0;
  const totalPrice = product.basePrice + storageDelta;

  return (
    <div className="flex flex-col gap-5">
      <img
        src={product.image}
        alt={product.name}
        className="w-full aspect-square object-cover rounded-xl"
      />

      {/* Color picker — radio-group pattern for accessibility */}
      <fieldset>
        <legend className="text-sm font-medium mb-2">Color</legend>
        <div role="radiogroup" className="flex gap-2">
          {product.colors.map((color) => (
            <button
              key={color.name}
              role="radio"
              aria-checked={selectedColor === color.name}
              aria-label={color.name}
              onClick={() => setSelectedColor(color.name)}
              className={`w-9 h-9 rounded-full border-2 transition-all ${
                selectedColor === color.name ? "border-gray-900 scale-110" : "border-gray-300"
              }`}
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>
        <p className="text-sm text-gray-600 mt-1">{selectedColor}</p>
      </fieldset>

      {/* Storage picker — same radio-group pattern */}
      <fieldset>
        <legend className="text-sm font-medium mb-2">Storage</legend>
        <div role="radiogroup" className="flex gap-2 flex-wrap">
          {product.storageOptions.map((option) => (
            <button
              key={option.size}
              role="radio"
              aria-checked={selectedStorage === option.size}
              onClick={() => setSelectedStorage(option.size)}
              className={`px-4 py-2 rounded-lg border text-sm font-medium ${
                selectedStorage === option.size
                  ? "border-gray-900 bg-gray-900 text-white"
                  : "border-gray-300 text-gray-700"
              }`}
            >
              {option.size}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex items-center justify-between pt-2 border-t">
        <span className="text-lg font-semibold">${totalPrice}</span>
        <button
          onClick={() => onAddToCart(product, selectedColor, selectedStorage)}
          className="rounded-full bg-gray-900 text-white px-6 py-2.5 text-sm font-medium hover:bg-gray-700"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}