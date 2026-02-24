import { getAllOrders } from "@/actions/order";
import { getProducts } from "@/actions/product";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import {
  ArrowDownRight,
  ArrowUpRight,
  DollarSign,
  Eye,
  Package,
  Plus,
  ShoppingBag,
  TrendingUp
} from "lucide-react";
import Link from "next/link";

export default async function AdminDashboard() {
  const [orders, products] = await Promise.all([getAllOrders(), getProducts()]);

  const totalRevenue = orders.reduce((acc, order) => acc + Number(order.total), 0);
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === "PENDING").length;
  const totalProducts = products.length;

  // Calculate revenue change (mock data for demo)
  const revenueChange = 12.5;
  const ordersChange = 8.2;

  const stats = [
    {
      title: "Total Revenue",
      value: formatPrice(totalRevenue),
      change: `+${revenueChange}%`,
      changeType: "positive",
      icon: DollarSign,
      gradient: "from-emerald-500 to-teal-600",
      iconBg: "from-emerald-500/20 to-teal-500/20",
    },
    {
      title: "Total Orders",
      value: totalOrders.toString(),
      change: `+${ordersChange}%`,
      changeType: "positive",
      icon: ShoppingBag,
      gradient: "from-blue-500 to-indigo-600",
      iconBg: "from-blue-500/20 to-indigo-500/20",
    },
    {
      title: "Pending Orders",
      value: pendingOrders.toString(),
      change: "Needs attention",
      changeType: "neutral",
      icon: TrendingUp,
      gradient: "from-amber-500 to-orange-600",
      iconBg: "from-amber-500/20 to-orange-500/20",
    },
    {
      title: "Total Products",
      value: totalProducts.toString(),
      change: "Active listings",
      changeType: "neutral",
      icon: Package,
      gradient: "from-purple-500 to-pink-600",
      iconBg: "from-purple-500/20 to-pink-500/20",
    },
  ];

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

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back! Here&apos;s what&apos;s happening with your store.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/products/new">
            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 border-0 shadow-lg shadow-blue-500/25">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards with Gradients */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="relative overflow-hidden border-0 shadow-lg">
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-5`} />
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.iconBg}`}>
                    <Icon className="h-6 w-6 text-slate-700 dark:text-slate-300" />
                  </div>
                  {stat.changeType === "positive" && (
                    <span className="flex items-center text-sm font-medium text-emerald-600">
                      <ArrowUpRight className="h-4 w-4 mr-1" />
                      {stat.change}
                    </span>
                  )}
                  {stat.changeType === "negative" && (
                    <span className="flex items-center text-sm font-medium text-red-600">
                      <ArrowDownRight className="h-4 w-4 mr-1" />
                      {stat.change}
                    </span>
                  )}
                  {stat.changeType === "neutral" && (
                    <span className="text-sm text-slate-500">{stat.change}</span>
                  )}
                </div>
                <div className="mt-4">
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.title}</p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Orders Section */}
      <Card className="border-slate-200 dark:border-slate-800 shadow-lg">
        <CardHeader className="pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-slate-900 dark:text-white">
              Recent Orders
            </CardTitle>
            <Link href="/admin/orders">
              <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                View All
                <ArrowUpRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50">
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Order ID</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Customer</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Items</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Date</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {orders.slice(0, 8).map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-4 px-6">
                      <span className="font-mono text-sm text-slate-900 dark:text-white font-medium">
                        #{order.id.slice(0, 8).toUpperCase()}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{order.user?.name || "Unknown"}</p>
                        <p className="text-sm text-slate-500">{order.user?.email}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-300">
                      {order.items?.length || 0} items
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {formatPrice(Number(order.total))}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusBadge(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-300">
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td className="py-4 px-6">
                      <Link href={`/admin/orders/${order.id}`}>
                        <Button variant="ghost" size="sm" className="hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-500">
                      <div className="flex flex-col items-center">
                        <ShoppingBag className="h-12 w-12 text-slate-300 mb-3" />
                        <p>No orders found</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/admin/products/new">
          <Card className="hover:shadow-xl transition-shadow cursor-pointer border-2 border-transparent hover:border-blue-500/20">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/30">
                <Plus className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Add New Product</p>
                <p className="text-sm text-slate-500">Create a new listing</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        
        <Link href="/admin/orders">
          <Card className="hover:shadow-xl transition-shadow cursor-pointer border-2 border-transparent hover:border-purple-500/20">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-purple-100 dark:bg-purple-900/30">
                <ShoppingBag className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Manage Orders</p>
                <p className="text-sm text-slate-500">{pendingOrders} pending orders</p>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/products">
          <Card className="hover:shadow-xl transition-shadow cursor-pointer border-2 border-transparent hover:border-emerald-500/20">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-900/30">
                <Package className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">View Products</p>
                <p className="text-sm text-slate-500">{totalProducts} total products</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
