"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Calendar,
    DollarSign,
    Mail,
    MoreHorizontal,
    Search,
    ShoppingBag,
    Users
} from "lucide-react";
import { useEffect, useState } from "react";

interface Customer {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  role: string;
  createdAt: Date;
  _count: {
    orders: number;
  };
  orders: {
    total: number | any;
  }[];
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  useEffect(() => {
    async function fetchCustomers() {
      try {
        const response = await fetch("/api/admin/customers");
        if (response.ok) {
          const data = await response.json();
          setCustomers(data);
        } else {
          // Mock data for demo if API doesn't exist
          setCustomers([
            {
              id: "1",
              name: "John Doe",
              email: "john@example.com",
              image: null,
              role: "USER",
              createdAt: new Date("2024-01-15"),
              _count: { orders: 5 },
              orders: [{ total: 599.99 }]
            },
            {
              id: "2",
              name: "Jane Smith",
              email: "jane@example.com",
              image: null,
              role: "USER",
              createdAt: new Date("2024-02-20"),
              _count: { orders: 3 },
              orders: [{ total: 249.99 }]
            },
            {
              id: "3",
              name: "Mike Johnson",
              email: "mike@example.com",
              image: null,
              role: "USER",
              createdAt: new Date("2024-03-10"),
              _count: { orders: 8 },
              orders: [{ total: 1299.99 }]
            }
          ]);
        }
      } catch (error) {
        console.error("Failed to fetch customers:", error);
        // Mock data
        setCustomers([
          {
            id: "1",
            name: "John Doe",
            email: "john@example.com",
            image: null,
            role: "USER",
            createdAt: new Date("2024-01-15"),
            _count: { orders: 5 },
            orders: [{ total: 599.99 }]
          },
          {
            id: "2",
            name: "Jane Smith",
            email: "jane@example.com",
            image: null,
            role: "USER",
            createdAt: new Date("2024-02-20"),
            _count: { orders: 3 },
            orders: [{ total: 249.99 }]
          },
          {
            id: "3",
            name: "Mike Johnson",
            email: "mike@example.com",
            image: null,
            role: "USER",
            createdAt: new Date("2024-03-10"),
            _count: { orders: 8 },
            orders: [{ total: 1299.99 }]
          }
        ]);
      } finally {
        setLoading(false);
      }
    }
    fetchCustomers();
  }, []);

  const filteredCustomers = customers.filter((customer) =>
    customer.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getTotalSpent = (customer: Customer) => {
    return customer.orders.reduce((acc, order) => {
      const total = typeof order.total === 'number' ? order.total : Number(order.total);
      return acc + total;
    }, 0);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="h-8 w-32 bg-slate-200 rounded animate-pulse" />
            <div className="h-4 w-48 bg-slate-200 rounded animate-pulse mt-2" />
          </div>
        </div>
        <Card>
          <CardContent className="py-12">
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Customers</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your customer base</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">Total Customers</p>
                <p className="text-3xl font-bold mt-1">{customers.length}</p>
              </div>
              <Users className="h-10 w-10 text-blue-200" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-100">Total Orders</p>
                <p className="text-3xl font-bold mt-1">
                  {customers.reduce((acc, c) => acc + c._count.orders, 0)}
                </p>
              </div>
              <ShoppingBag className="h-10 w-10 text-emerald-200" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100">Total Revenue</p>
                <p className="text-3xl font-bold mt-1">
                  ${customers.reduce((acc, c) => acc + getTotalSpent(c), 0).toFixed(2)}
                </p>
              </div>
              <DollarSign className="h-10 w-10 text-purple-200" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-100">Avg. Order Value</p>
                <p className="text-3xl font-bold mt-1">
                  ${(customers.reduce((acc, c) => acc + getTotalSpent(c), 0) / customers.reduce((acc, c) => acc + c._count.orders, 0) || 0).toFixed(2)}
                </p>
              </div>
              <DollarSign className="h-10 w-10 text-amber-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="border-slate-200 dark:border-slate-800">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search customers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 pl-10 pr-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Customers Table */}
      <Card className="border-slate-200 dark:border-slate-800 shadow-lg">
        <CardHeader className="pb-4 border-b border-slate-200 dark:border-slate-800">
          <CardTitle className="text-lg font-semibold text-slate-900 dark:text-white">
            All Customers ({filteredCustomers.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50">
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Customer</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Contact</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Orders</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Total Spent</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Joined</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium">
                          {customer.name?.[0] || customer.email[0].toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">
                            {customer.name || "Unknown"}
                          </p>
                          <p className="text-sm text-slate-500">{customer.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                          <Mail className="h-4 w-4 text-slate-400" />
                          {customer.email}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-medium text-slate-900 dark:text-white">
                        {customer._count.orders}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        ${getTotalSpent(customer).toFixed(2)}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <Calendar className="h-4 w-4 text-slate-400" />
                        {new Date(customer.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
                {filteredCustomers.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-500">
                      <div className="flex flex-col items-center">
                        <Users className="h-12 w-12 text-slate-300 mb-3" />
                        <p className="font-medium">No customers found</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
