"use client";

import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/store/use-cart";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number | string | { toNumber(): number };
    images: string[];
    category: string;
    stock?: number;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const { id, name, slug, price, images, category, stock = 0 } = product;
  const addItem = useCart((state) => state.addItem);

  // Handle different price types from Prisma
  const numericPrice = typeof price === 'number' 
    ? price 
    : typeof price === 'string' 
      ? parseFloat(price) 
      : price.toNumber();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id,
      name,
      price: numericPrice,
      image: images[0] || "",
      quantity: 1,
    });
  };

  const isOutOfStock = stock === 0;

  return (
    <Link href={`/product/${slug}`} className="group block">
      <div className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white dark:bg-zinc-900">
        <div className="aspect-square w-full relative bg-zinc-200 dark:bg-zinc-800">
          {images && images.length > 0 && images[0] ? (
            <Image
              src={images[0]}
              alt={name}
              fill
              className="object-cover group-hover:scale-105 transition-transform"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-zinc-500">
              No Image
            </div>
          )}
          {isOutOfStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white font-medium px-3 py-1 bg-red-600 rounded">
                Out of Stock
              </span>
            </div>
          )}
        </div>
        <div className="p-4">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{category}</p>
          <h3 className="font-semibold mt-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
            {name}
          </h3>
          <div className="flex items-center justify-between mt-3">
            <p className="font-bold text-lg">{formatPrice(numericPrice)}</p>
            <Button 
              size="sm" 
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              variant={isOutOfStock ? "outline" : "default"}
            >
              {isOutOfStock ? "Out of Stock" : "Add to Cart"}
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
}
