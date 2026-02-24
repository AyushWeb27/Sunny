"use client";

import { Button } from "@/components/ui/button";
import { useCart } from "@/store/use-cart";
import { useState } from "react";
import { toast } from "sonner";

interface AddToCartButtonProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
  stock: number;
}

export function AddToCartButton({ product, stock }: AddToCartButtonProps) {
  const addItem = useCart((state) => state.addItem);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddToCart = async () => {
    if (stock === 0) return;
    
    setIsLoading(true);
    try {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      });
      toast.success(`${product.name} added to cart`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button 
      onClick={handleAddToCart} 
      disabled={stock === 0 || isLoading}
      size="lg"
    >
      {stock === 0 ? "Out of Stock" : isLoading ? "Adding..." : "Add to Cart"}
    </Button>
  );
}
