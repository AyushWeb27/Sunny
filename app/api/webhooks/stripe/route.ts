import prisma from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = (await headers()).get("stripe-signature") as string;

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new NextResponse(`Webhook Error: ${errorMessage}`, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    
    // Update order status to PROCESSING after successful payment
    if (session.metadata?.orderId) {
      await prisma.order.update({
        where: { id: session.metadata.orderId },
        data: {
          status: "PROCESSING",
          stripePaymentId: session.payment_intent as string,
        },
      });
    }
  }

  if (event.type === "payment_intent.payment_failed") {
    const paymentIntent = event.data.object;
    
    // Update order status to CANCELLED on payment failure
    if (paymentIntent.metadata?.orderId) {
      await prisma.order.update({
        where: { id: paymentIntent.metadata.orderId },
        data: { status: "CANCELLED" },
      });
    }
  }

  return new NextResponse(null, { status: 200 });
}
