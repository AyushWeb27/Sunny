"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    ArrowDownRight,
    ArrowUpRight,
    DollarSign,
    Package,
    ShoppingBag,
    TrendingDown,
    TrendingUp,
    Users
} from "lucide-react";
import { useEffect, useState } from "react";

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setLoading(false), 1000);
  }, []);

  const stats = [
    {
      title: "Total Revenue",
      value: "$12,450.00",
      change: "+12.5%",
      changeType: "positive",
      icon: DollarSign,
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      title: "Total Orders",
      value: "156",
      change: "+8.2%",
      changeType: "positive",
      icon: ShoppingBag,
      gradient: "from-blue-500 to-indigo-600",
    },
    {
      title: "Total Customers",
      value: "89",
      change: "+15.3%",
      changeType: "positive",
      icon: Users,
      gradient: "from-purple-500 to-pink-600",
    },
    {
      title: "Products Sold",
      value: "342",
      change: "-2.4%",
      changeType: "negative",
      icon: Package,
      gradient: "from-amber-500 to-orange-600",
    },
  ];

  const topProducts = [
    { name: "iPhone 15 Pro Max", sales: 45, revenue: 58455, trend: "up" },
    { name: "MacBook Pro M3", sales: 28, revenue: 41972, trend: "up" },
    { name: "AirPods Pro", sales: 67, revenue: 20033, trend: "up" },
    { name: "iPad Air", sales: 23, revenue: 16137, trend: "down" },
    { name: "Apple Watch", sales: 19, revenue: 9500, trend: "up" },
  ];

  const recentActivity = [
    { type: "order", message: "New order #1234 placed", time: "2 min ago" },
    { type: "customer", message: "New customer registered: john@email.com", time: "15 min ago" },
    { type: "product", message: "Product 'iPhone 15' is low on stock", time: "1 hour ago" },
    { type: "order", message: "Order #1233 has been shipped", time: "2 hours ago" },
    { type: "review", message: "New 5-star review for 'MacBook Pro'", time: "3 hours ago" },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="h-8 w-32 bg-slate-200 rounded animate-pulse" />
            <div className="h-4 w-48 bg-slate-200 rounded animate-pulse mt-2" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i}>
              <CardContent className="py-8">
                <div className="animate-pulse space-y-3">
                  <div className="h-4 w-24 bg-slate-200 rounded" />
                  <div className="h-8 w-32 bg-slate-200 rounded" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Analytics</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Track your store performance</p>
        </div>
        <select className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Last 90 days</option>
          <option>This year</option>
        </select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="relative overflow-hidden border-0 shadow-lg">
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-5`} />
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.gradient} opacity-20`}>
                    <Icon className="h-6 w-6 text-slate-700 dark:text-slate-300" />
                  </div>
                  {stat.changeType === "positive" ? (
                    <span className="flex items-center text-sm font-medium text-emerald-600">
                      <ArrowUpRight className="h-4 w-4 mr-1" />
                      {stat.change}
                    </span>
                  ) : (
                    <span className="flex items-center text-sm font-medium text-red-600">
                      <ArrowDownRight className="h-4 w-4 mr-1" />
                      {stat.change}
                    </span>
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

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold text-slate-900 dark:text-white">
              Revenue Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between gap-2">
              {[65, 45, 78, 52, 89, 67, 95, 72, 88, 76, 92, 85].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div 
                    className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-md transition-all hover:from-blue-600 hover:to-blue-500"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-xs text-slate-400">Mon</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Traffic Sources */}
        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold text-slate-900 dark:text-white">
              Traffic Sources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                    <span className="text-sm text-slate-600 dark:text-slate-300">Direct</span>
                  </div>
                  <span className="text-sm font-medium text-slate-900 dark:text-white">45%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-[45%] bg-blue-500 rounded-full" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="text-sm text-slate-600 dark:text-slate-300">Organic</span>
                  </div>
                  <span className="text-sm font-medium text-slate-900 dark:text-white">30%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-[30%] bg-emerald-500 rounded-full" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-purple-500" />
                    <span className="text-sm text-slate-600 dark:text-slate-300">Social</span>
                  </div>
                  <span className="text-sm font-medium text-slate-900 dark:text-white">15%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-[15%] bg-purple-500 rounded-full" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <span className="text-sm text-slate-600 dark:text-slate-300">Referral</span>
                  </div>
                  <span className="text-sm font-medium text-slate-900 dark:text-white">10%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-[10%] bg-amber-500 rounded-full" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Products */}
        <Card className="lg:col-span-2 border-slate-200 dark:border-slate-800">
          <CardHeader className="pb-4 border-b border-slate-200 dark:border-slate-800">
            <CardTitle className="text-lg font-semibold text-slate-900 dark:text-white">
              Top Selling Products
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50">
                  <th className="text-left py-3 px-6 text-xs font-semibold text-slate-500 uppercase">Product</th>
                  <th className="text-left py-3 px-6 text-xs font-semibold text-slate-500 uppercase">Sales</th>
                  <th className="text-left py-3 px-6 text-xs font-semibold text-slate-500 uppercase">Revenue</th>
                  <th className="text-left py-3 px-6 text-xs font-semibold text-slate-500 uppercase">Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {topProducts.map((product, i) => (
                  <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="py-4 px-6 font-medium text-slate-900 dark:text-white">{product.name}</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-300">{product.sales}</td>
                    <td className="py-4 px-6 font-medium text-slate-900 dark:text-white">${product.revenue.toLocaleString()}</td>
                    <td className="py-4 px-6">
                      {product.trend === "up" ? (
                        <span className="flex items-center text-emerald-600 text-sm">
                          <TrendingUp className="h-4 w-4 mr-1" />
                        </span>
                      ) : (
                        <span className="flex items-center text-red-600 text-sm">
                          <TrendingDown className="h-4 w-4 mr-1" />
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader className="pb-4 border-b border-slate-200 dark:border-slate-800">
            <CardTitle className="text-lg font-semibold text-slate-900 dark:text-white">
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    activity.type === "order" ? "bg-blue-100 text-blue-600" :
                    activity.type === "customer" ? "bg-purple-100 text-purple-600" :
                    activity.type === "product" ? "bg-amber-100 text-amber-600" :
                    "bg-emerald-100 text-emerald-600"
                  }`}>
                    {activity.type === "order" && <ShoppingBag className="h-4 w-4" />}
                    {activity.type === "customer" && <Users className="h-4 w-4" />}
                    {activity.type === "product" && <Package className="h-4 w-4" />}
                    {activity.type === "review" && <TrendingUp className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-900 dark:text-white truncate">{activity.message}</p>
                    <p className="text-xs text-slate-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
