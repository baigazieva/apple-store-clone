export type Product = {
    id: string;
    name: string;
    basePrice: number;
    image: string;
    colors: { name: string; hex: string }[];
    storageOptions: { size: string; priceDelta: number }[];
  };
  
  export const products: Product[] = [
    {
      id: "phone-1",
      name: "Aria Phone",
      basePrice: 799,
      image: "https://placehold.co/400x400",
      colors: [
        { name: "Midnight", hex: "#1d1d1f" },
        { name: "Starlight", hex: "#f5f5f0" },
        { name: "Blue", hex: "#3b6ea5" },
      ],
      storageOptions: [
        { size: "128GB", priceDelta: 0 },
        { size: "256GB", priceDelta: 100 },
        { size: "512GB", priceDelta: 300 },
      ],
    },
   
  ];