"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    ArrowRight,
    CreditCard,
    Heart,
    MapPin,
    Package,
    Settings,
    ShoppingBag,
    User
} from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Order {
  id: string;
  total: number;
  status: string;
  createdAt: Date;
  items: { quantity: number }[];
}

export default function AccountPage() {
  const { data: session, status } = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user) {
      // Fetch user orders
      setOrders([
        {
          id: "1",
          total: 299.99,
          status: "DELIVERED",
          createdAt: new Date("2024-03-15"),
          items: [{ quantity: 2 }]
        },
        {
          id: "2",
          total: 149.99,
          status: "PROCESSING",
          createdAt: new Date("2024-03-20"),
          items: [{ quantity: 1 }]
        }
      ]);
      setLoading(false);
    }
  }, [session]);

  if (status === "loading") {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-32 bg-zinc-200 rounded" />
          <div className="h-64 bg-zinc-200 rounded" />
        </div>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Please sign in to view your account</h1>
        <Link href="/login">
          <Button>Sign In</Button>
        </Link>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      DELIVERED: "bg-emerald-100 text-emerald-700",
      PROCESSING: "bg-blue-100 text-blue-700",
      SHIPPED: "bg-purple-100 text-purple-700",
      PENDING: "bg-amber-100 text-amber-700",
      CANCELLED: "bg-red-100 text-red-700",
    };
    return styles[status] || "bg-zinc-100 text-zinc-700";
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
          Welcome back, {session?.user?.name || "User"}!
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-2">
          Manage your account and view your order history
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          {/* User Info Card */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold">
                  {session?.user?.name?.[0] || session?.user?.email?.[0] || "U"}
                </div>
                <div>
                  <p className="font-semibold text-zinc-900 dark:text-white">
                    {session?.user?.name || "User"}
                  </p>
                  <p className="text-sm text-zinc-500">{session?.user?.email}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <Card>
            <CardContent className="p-2">
              <nav className="space-y-1">
                <Link href="/account" className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white">
                  <User className="h-5 w-5" />
                  My Account
                </Link>
                <Link href="/account/orders" className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <Package className="h-5 w-5" />
                  My Orders
                </Link>
                <Link href="/account/wishlist" className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <Heart className="h-5 w-5" />
                  Wishlist
                </Link>
                <Link href="/account/addresses" className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <MapPin className="h-5 w-5" />
                  Addresses
                </Link>
                <Link href="/account/payment" className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <CreditCard className="h-5 w-5" />
                  Payment Methods
                </Link>
                <Link href="/account/settings" className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <Settings className="h-5 w-5" />
                  Settings
                </Link>
              </nav>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100">Total Orders</p>
                    <p className="text-3xl font-bold mt-1">{orders.length}</p>
                  </div>
                  <ShoppingBag className="h-10 w-10 text-blue-200" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-emerald-100">Total Spent</p>
                    <p className="text-3xl font-bold mt-1">
                      ${orders.reduce((acc, o) => acc + o.total, 0).toFixed(2)}
                    </p>
                  </div>
                  <CreditCard className="h-10 w-10 text-emerald-200" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100">Wishlist Items</p>
                    <p className="text-3xl font-bold mt-1">0</p>
                  </div>
                  <Heart className="h-10 w-10 text-purple-200" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Orders */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>View and track your recent orders</CardDescription>
              </div>
              <Link href="/account/orders">
                <Button variant="ghost" size="sm">
                  View All <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="animate-pulse space-y-4">
                  {[1, 2].map((i) => (
                    <div key={i} className="h-20 bg-zinc-100 dark:bg-zinc-800 rounded" />
                  ))}
                </div>
              ) : orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                          <Package className="h-6 w-6 text-zinc-500" />
                        </div>
                        <div>
                          <p className="font-medium text-zinc-900 dark:text-white">
                            Order #{order.id.slice(0, 8).toUpperCase()}
                          </p>
                          <p className="text-sm text-zinc-500">
                            {new Date(order.createdAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })} • {order.items.reduce((acc, i) => acc + i.quantity, 0)} items
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(order.status)}`}>
                          {order.status}
                        </span>
                        <span className="font-semibold text-zinc-900 dark:text-white">
                          ${order.total.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <ShoppingBag className="h-12 w-12 text-zinc-300 mx-auto mb-3" />
                  <p className="text-zinc-500">No orders yet</p>
                  <Link href="/">
                    <Button className="mt-4">Start Shopping</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Account Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
              <CardDescription>Manage your personal information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue={session?.user?.name || ""} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" defaultValue={session?.user?.email || ""} disabled />
                </div>
              </div>
              <div className="flex gap-4">
                <Button>Save Changes</Button>
                <Button variant="outline">Change Password</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
