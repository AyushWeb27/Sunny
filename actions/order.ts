"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Helper to serialize Prisma Decimal to number
function serializeOrder(order: any) {
  if (!order) return order;
  return {
    ...order,
    total: Number(order.total),
    items: order.items?.map((item: any) => ({
      ...item,
      price: Number(item.price),
    })),
  };
}

function serializeOrders(orders: any[]) {
  return orders.map(serializeOrder);
}

export async function getAllOrders() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      items: {
        include: {
          product: {
            select: {
              id: true,
              name: true,
              images: true,
            },
          },
        },
      },
    },
  });
  return serializeOrders(orders);
}

export async function getOrderById(id: string) {
  if (!id) return null;
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
        },
      },
      items: {
        include: {
          product: {
            select: {
              id: true,
              name: true,
              slug: true,
              images: true,
            },
          },
        },
      },
    },
  });
  return serializeOrder(order);
}

export async function getOrdersByUserId(userId: string) {
  const orders = await prisma.order.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      items: {
        include: {
          product: {
            select: {
              id: true,
              name: true,
              images: true,
            },
          },
        },
      },
    },
  });
  return serializeOrders(orders);
}

export async function updateOrderStatus(
  id: string,
  status: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED"
) {
  const order = await prisma.order.update({
    where: { id },
    data: { status },
  });
  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${id}`);
  revalidatePath("/admin");
  return serializeOrder(order);
}

export async function deleteOrder(id: string) {
  const order = await prisma.order.delete({
    where: { id },
  });
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
  return serializeOrder(order);
}

export async function getOrdersByStatus(status: string) {
  const orders = await prisma.order.findMany({
    where: { status: status as any },
    orderBy: { createdAt: "desc" },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      items: true,
    },
  });
  return serializeOrders(orders);
}

export async function getOrderStats() {
  const orders = await prisma.order.findMany();
  
  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === "PENDING").length,
    processing: orders.filter(o => o.status === "PROCESSING").length,
    shipped: orders.filter(o => o.status === "SHIPPED").length,
    delivered: orders.filter(o => o.status === "DELIVERED").length,
    cancelled: orders.filter(o => o.status === "CANCELLED").length,
    totalRevenue: orders.reduce((acc, o) => acc + Number(o.total), 0),
  };
  
  return stats;
}
