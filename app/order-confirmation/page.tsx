import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <div className="max-w-md mx-auto">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-4">Order Confirmed!</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8">
          Thank you for your purchase. Your order has been received and is being processed.
        </p>
        <div className="space-y-4">
          <Link href="/">
            <Button className="w-full">Continue Shopping</Button>
          </Link>
          <Link href="/account/orders" className="block">
            <Button variant="outline" className="w-full">
              View Orders
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
