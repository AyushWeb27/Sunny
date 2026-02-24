"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Helper to serialize Prisma Decimal to number
function serializeProduct(product: any) {
  if (!product) return product;
  return {
    ...product,
    price: Number(product.price),
  };
}

function serializeProducts(products: any[]) {
  return products.map(serializeProduct);
}

export async function getProducts() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });
  return serializeProducts(products);
}

export async function getProductBySlug(slug: string) {
  if (!slug) return null;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      reviews: {
        include: {
          user: {
            select: {
              name: true,
              image: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });
  return serializeProduct(product);
}

export async function getProductById(id: string) {
  if (!id) return null;
  const product = await prisma.product.findUnique({
    where: { id },
  });
  return serializeProduct(product);
}

export async function getFeaturedProducts() {
  const products = await prisma.product.findMany({
    where: { featured: true },
    orderBy: { createdAt: "desc" },
  });
  return serializeProducts(products);
}

export async function createProduct(data: {
  name: string;
  slug: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  stock: number;
  featured?: boolean;
}) {
  // Check if slug already exists and generate a unique one if needed
  let slug = data.slug;
  let counter = 1;
  
  while (await prisma.product.findUnique({ where: { slug } })) {
    slug = `${data.slug}-${counter}`;
    counter++;
  }

  const product = await prisma.product.create({
    data: {
      ...data,
      slug,
    },
  });
  revalidatePath("/admin");
  revalidatePath("/admin/products");
  revalidatePath("/");
  return serializeProduct(product);
}

export async function updateProduct(
  id: string,
  data: {
    name?: string;
    slug?: string;
    description?: string;
    price?: number;
    images?: string[];
    category?: string;
    stock?: number;
    featured?: boolean;
  }
) {
  // If slug is being updated, check if it already exists
  if (data.slug) {
    const existingProduct = await prisma.product.findFirst({
      where: {
        slug: data.slug,
        NOT: { id },
      },
    });
    
    if (existingProduct) {
      // Generate a unique slug by appending a suffix
      let slug = data.slug;
      let counter = 1;
      
      while (await prisma.product.findFirst({ 
        where: { 
          slug,
          NOT: { id },
        } 
      })) {
        slug = `${data.slug}-${counter}`;
        counter++;
      }
      
      data.slug = slug;
    }
  }

  const product = await prisma.product.update({
    where: { id },
    data,
  });
  revalidatePath("/admin");
  revalidatePath("/admin/products");
  revalidatePath("/");
  return serializeProduct(product);
}

export async function deleteProduct(id: string) {
  const product = await prisma.product.delete({
    where: { id },
  });
  revalidatePath("/admin");
  revalidatePath("/admin/products");
  revalidatePath("/");
  return serializeProduct(product);
}

export async function deleteProductById(formData: FormData) {
  const id = formData.get("id") as string;
  await deleteProduct(id);
}

export async function getProductsByCategory(category: string) {
  const products = await prisma.product.findMany({
    where: { category },
    orderBy: { createdAt: "desc" },
  });
  return serializeProducts(products);
}

export async function searchProducts(query: string) {
  const products = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: query, mode: "insensitive" } },
        { description: { contains: query, mode: "insensitive" } },
      ],
    },
    orderBy: { createdAt: "desc" },
  });
  return serializeProducts(products);
}
