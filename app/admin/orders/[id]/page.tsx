"use client";

import { getOrderById, updateOrderStatus } from "@/actions/order";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  CreditCard,
  Package,
  Truck,
  User,
  XCircle
} from "lucide-react";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";

type OrderStatus = "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";

const statusSteps = [
  { status: "PENDING", label: "Order Placed", icon: Clock },
  { status: "PROCESSING", label: "Processing", icon: Package },
  { status: "SHIPPED", label: "Shipped", icon: Truck },
  { status: "DELIVERED", label: "Delivered", icon: CheckCircle },
];

export default function OrderDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = use(props.params);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    async function fetchOrder() {
      try {
        const data = await getOrderById(params.id);
        setOrder(data);
      } catch (err) {
        console.error("Failed to fetch order:", err);
      }
    }
    fetchOrder();
  }, [params.id]);

  async function handleStatusChange(newStatus: OrderStatus) {
    setLoading(true);
    try {
      await updateOrderStatus(params.id, newStatus);
      setOrder((prev: any) => ({ ...prev, status: newStatus }));
    } catch (err) {
      console.error("Failed to update order status:", err);
    } finally {
      setLoading(false);
    }
  }

  const getStatusIndex = (status: string) => {
    return statusSteps.findIndex(step => step.status === status);
  };

  const getStatusBadge = (status: string) => {
    const statusStyles: Record<string, string> = {
      DELIVERED: "bg-emerald-100 text-emerald-700 border-emerald-200",
      CANCELLED: "bg-red-100 text-red-700 border-red-200",
      SHIPPED: "bg-blue-100 text-blue-700 border-blue-200",
      PROCESSING: "bg-purple-100 text-purple-700 border-purple-200",
      PENDING: "bg-amber-100 text-amber-700 border-amber-200",
    };
    return statusStyles[status] || "bg-slate-100 text-slate-700";
  };

  if (!order) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => router.push("/admin/orders")} className="hover:bg-slate-100 dark:hover:bg-slate-800">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Orders
        </Button>
        
        <Card>
          <CardContent className="py-12">
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
            </div>
            <p className="text-center text-slate-500 mt-4">Loading order...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentStatusIndex = getStatusIndex(order.status);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            onClick={() => router.push("/admin/orders")}
            className="hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Order #{order.id.slice(0, 8).toUpperCase()}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Placed on {new Date(order.createdAt).toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
        <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border ${getStatusBadge(order.status)}`}>
          {order.status}
        </span>
      </div>

      {/* Order Timeline */}
      <Card className="border-slate-200 dark:border-slate-800 shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold">Order Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between relative">
            {statusSteps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = index <= currentStatusIndex;
              const isCurrent = index === currentStatusIndex;
              const isCancelled = order.status === "CANCELLED";

              return (
                <div key={step.status} className="flex flex-col items-center flex-1 z-10">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                    isCancelled 
                      ? "bg-red-100 dark:bg-red-900/30"
                      : isCompleted 
                        ? "bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/25" 
                        : "bg-slate-100 dark:bg-slate-800"
                  }`}>
                    <Icon className={`h-5 w-5 ${
                      isCancelled
                        ? "text-red-600"
                        : isCompleted 
                          ? "text-white" 
                          : "text-slate-400"
                    }`} />
                  </div>
                  <p className={`mt-2 text-sm font-medium ${
                    isCancelled
                      ? "text-red-600"
                      : isCurrent 
                        ? "text-slate-900 dark:text-white" 
                        : "text-slate-500"
                  }`}>
                    {step.label}
                  </p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Items */}
          <Card className="border-slate-200 dark:border-slate-800 shadow-lg">
            <CardHeader className="pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold">Order Items</CardTitle>
                <span className="text-sm text-slate-500">{order.items?.length || 0} items</span>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {order.items?.map((item: any) => (
                  <div key={item.id} className="flex items-center gap-4 p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                    {item.product?.images && item.product.images.length > 0 ? (
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-20 h-20 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                        <Package className="h-8 w-8 text-slate-400" />
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-slate-900 dark:text-white">{item.product?.name || "Product"}</p>
                      <p className="text-sm text-slate-500">
                        {formatPrice(Number(item.price))} × {item.quantity}
                      </p>
                    </div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {formatPrice(Number(item.price) * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Order Total */}
              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-center">
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">Total</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {formatPrice(Number(order.total))}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Customer Info */}
          <Card className="border-slate-200 dark:border-slate-800 shadow-lg">
            <CardHeader className="pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                  <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-lg font-semibold">Customer</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium">
                    {(order.user?.name || "U").charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{order.user?.name || "Unknown"}</p>
                    <p className="text-sm text-slate-500">{order.user?.email}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Update Status */}
          <Card className="border-slate-200 dark:border-slate-800 shadow-lg">
            <CardHeader className="pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                  <Package className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle className="text-lg font-semibold">Update Status</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-2">
                <Button
                  variant="outline"
                  className={`w-full justify-start ${order.status === "PENDING" ? "ring-2 ring-amber-500" : ""}`}
                  onClick={() => handleStatusChange("PENDING")}
                  disabled={loading || order.status === "PENDING"}
                >
                  <span className={`w-2 h-2 rounded-full mr-2 ${
                    order.status === "PENDING" ? "bg-amber-500" : "bg-amber-300"
                  }`} />
                  Pending
                </Button>
                <Button
                  variant="outline"
                  className={`w-full justify-start ${order.status === "PROCESSING" ? "ring-2 ring-purple-500" : ""}`}
                  onClick={() => handleStatusChange("PROCESSING")}
                  disabled={loading || order.status === "PROCESSING"}
                >
                  <span className={`w-2 h-2 rounded-full mr-2 ${
                    order.status === "PROCESSING" ? "bg-purple-500" : "bg-purple-300"
                  }`} />
                  Processing
                </Button>
                <Button
                  variant="outline"
                  className={`w-full justify-start ${order.status === "SHIPPED" ? "ring-2 ring-blue-500" : ""}`}
                  onClick={() => handleStatusChange("SHIPPED")}
                  disabled={loading || order.status === "SHIPPED"}
                >
                  <span className={`w-2 h-2 rounded-full mr-2 ${
                    order.status === "SHIPPED" ? "bg-blue-500" : "bg-blue-300"
                  }`} />
                  Shipped
                </Button>
                <Button
                  variant="outline"
                  className={`w-full justify-start ${order.status === "DELIVERED" ? "ring-2 ring-green-500" : ""}`}
                  onClick={() => handleStatusChange("DELIVERED")}
                  disabled={loading || order.status === "DELIVERED"}
                >
                  <span className={`w-2 h-2 rounded-full mr-2 ${
                    order.status === "DELIVERED" ? "bg-green-500" : "bg-green-300"
                  }`} />
                  Delivered
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start text-red-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                  onClick={() => handleStatusChange("CANCELLED")}
                  disabled={loading || order.status === "CANCELLED"}
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  Cancelled
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Payment Info */}
          {order.stripePaymentId && (
            <Card className="border-slate-200 dark:border-slate-800 shadow-lg">
              <CardHeader className="pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                    <CreditCard className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <CardTitle className="text-lg font-semibold">Payment</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <p className="text-sm text-slate-500">Stripe Payment ID</p>
                  <p className="font-mono text-sm text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 p-2 rounded">
                    {order.stripePaymentId}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
