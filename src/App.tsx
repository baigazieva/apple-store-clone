import { useState } from "react";
import { ProductGrid } from "./ProductGrid";
import { Modal } from "./Modal";
import { ProductConfigurator } from "./ProductConfigurator";
import type { Product } from "../data/products";

function App() {
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const handleAddToCart = (product: Product, color: string, storage: string) => {
    console.log("Added to cart:", product.name, color, storage); // cart wiring comes in Step 5
    setActiveProduct(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <h1 className="text-2xl font-semibold p-6">Store</h1>
      <ProductGrid onQuickView={setActiveProduct} />

      <Modal
        isOpen={activeProduct !== null}
        onClose={() => setActiveProduct(null)}
        title={activeProduct?.name ?? ""}
      >
        {activeProduct && (
          <ProductConfigurator product={activeProduct} onAddToCart={handleAddToCart} />
        )}
      </Modal>
    </div>
  );
}

export default App;