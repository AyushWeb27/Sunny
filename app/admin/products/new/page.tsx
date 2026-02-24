"use client";

import { createProduct } from "@/actions/product";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Archive,
  ArrowLeft,
  DollarSign,
  Image as ImageIcon,
  Loader2,
  Package,
  Save,
  Star
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    
    const productData = {
      name: formData.get("name") as string,
      slug: formData.get("slug") as string,
      description: formData.get("description") as string,
      price: parseFloat(formData.get("price") as string),
      images: (formData.get("images") as string).split(",").map((img) => img.trim()).filter(Boolean),
      category: formData.get("category") as string,
      stock: parseInt(formData.get("stock") as string),
      featured: formData.get("featured") === "on",
    };

    try {
      await createProduct(productData);
      setSuccess(true);
      setTimeout(() => {
        router.push("/admin/products");
      }, 1500);
    } catch (err) {
      setError("Failed to create product. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            onClick={() => router.push("/admin/products")}
            className="hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Add New Product</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Create a new product listing</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info Card */}
            <Card className="border-slate-200 dark:border-slate-800 shadow-lg">
              <CardHeader className="pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                    <Package className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-lg font-semibold">Basic Information</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-slate-700 dark:text-slate-300">Product Name</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Enter product name"
                      className="h-11 border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="slug" className="text-slate-700 dark:text-slate-300">Slug</Label>
                    <Input
                      id="slug"
                      name="slug"
                      placeholder="product-slug"
                      className="h-11 border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-slate-700 dark:text-slate-300">Description</Label>
                  <textarea
                    id="description"
                    name="description"
                    className="flex min-h-[150px] w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm shadow-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Enter product description"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category" className="text-slate-700 dark:text-slate-300">Category</Label>
                  <Input
                    id="category"
                    name="category"
                    placeholder="e.g., Electronics"
                    className="h-11 border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Pricing Card */}
            <Card className="border-slate-200 dark:border-slate-800 shadow-lg">
              <CardHeader className="pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                    <DollarSign className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <CardTitle className="text-lg font-semibold">Pricing & Inventory</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="price" className="text-slate-700 dark:text-slate-300">Price</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                      <Input
                        id="price"
                        name="price"
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="0.00"
                        className="h-11 pl-8 border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stock" className="text-slate-700 dark:text-slate-300">Stock Quantity</Label>
                    <div className="relative">
                      <Archive className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input
                        id="stock"
                        name="stock"
                        type="number"
                        min="0"
                        placeholder="0"
                        className="h-11 pl-10 border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Images Card */}
            <Card className="border-slate-200 dark:border-slate-800 shadow-lg">
              <CardHeader className="pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                    <ImageIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <CardTitle className="text-lg font-semibold">Product Images</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <Label htmlFor="images" className="text-slate-700 dark:text-slate-300">Image URLs (comma-separated)</Label>
                  <Input
                    id="images"
                    name="images"
                    placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                    className="h-11 border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-xs text-slate-500">Separate multiple URLs with commas</p>
                </div>
                
                {/* Image Preview Placeholder */}
                <div className="mt-6 p-8 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                  <div className="flex flex-col items-center text-center">
                    <ImageIcon className="h-12 w-12 text-slate-300 mb-3" />
                    <p className="text-sm text-slate-500">Enter image URLs above to preview</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Publish Card */}
            <Card className="border-slate-200 dark:border-slate-800 shadow-lg">
              <CardHeader className="pb-4 border-b border-slate-200 dark:border-slate-800">
                <CardTitle className="text-lg font-semibold">Publish</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {error && (
                  <div className="p-3 text-sm text-red-500 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                    {error}
                  </div>
                )}

                {success && (
                  <div className="p-3 text-sm text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
                    Product created successfully! Redirecting...
                  </div>
                )}

                <div className="flex flex-col gap-3">
                  <Button 
                    type="submit" 
                    disabled={loading}
                    className="w-full h-11 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 border-0 shadow-lg"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        Create Product
                      </>
                    )}
                  </Button>
                  <Button 
                    type="button"
                    variant="outline"
                    onClick={() => router.push("/admin/products")}
                    className="w-full h-11"
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Featured Card */}
            <Card className="border-slate-200 dark:border-slate-800 shadow-lg">
              <CardHeader className="pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/30">
                    <Star className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <CardTitle className="text-lg font-semibold">Featured</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    id="featured"
                    name="featured"
                    className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <div>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Mark as featured
                    </span>
                    <p className="text-xs text-slate-500">Featured products appear on the homepage</p>
                  </div>
                </label>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
