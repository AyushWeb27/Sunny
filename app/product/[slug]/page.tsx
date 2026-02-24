import { getProductBySlug } from "@/actions/product";
import { ProductGallery } from "@/components/product/ProductGallery";
import { formatPrice } from "@/lib/utils";
import { notFound } from "next/navigation";
import { AddToCartButton } from "./add-to-cart-button";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Gallery */}
        <ProductGallery images={product.images} name={product.name} />

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{product.category}</p>
            <h1 className="text-3xl font-bold mt-1">{product.name}</h1>
          </div>

          <p className="text-2xl font-semibold">{formatPrice(Number(product.price))}</p>

          <div className="prose dark:prose-invert">
            <p>{product.description}</p>
          </div>

          <div className="flex items-center gap-4">
            <AddToCartButton
              product={{
                id: product.id,
                name: product.name,
                price: Number(product.price),
                image: product.images[0] || "",
              }}
              stock={product.stock}
            />
            {product.stock === 0 && (
              <p className="text-red-500">Out of stock</p>
            )}
            {product.stock > 0 && product.stock <= 5 && (
              <p className="text-orange-500">Only {product.stock} left in stock</p>
            )}
          </div>

          {/* Reviews Section */}
          {product.reviews && product.reviews.length > 0 && (
            <div className="border-t pt-6">
              <h2 className="text-xl font-semibold mb-4">Reviews</h2>
              <div className="space-y-4">
                {product.reviews.map((review) => (
                  <div key={review.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium">{review.user?.name || "Anonymous"}</p>
                      <div className="flex items-center">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className={i < review.rating ? "text-yellow-500" : "text-zinc-300"}>
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                    {review.comment && <p className="text-zinc-600 dark:text-zinc-400">{review.comment}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
