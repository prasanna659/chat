import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { razorpay } from "@/lib/razorpay";
import { getOrCreateUser } from "@/lib/auth";
import { z } from "zod";

const schema = z.object({ bundleId: z.string().min(1) });

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { bundleId } = schema.parse(body);

    const bundle = await prisma.bundle.findUnique({ where: { id: bundleId, isPublished: true } });
    if (!bundle) {
      return NextResponse.json({ error: "Bundle not found" }, { status: 404 });
    }

    const user = await getOrCreateUser();
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Check if already purchased
    const existing = await prisma.purchase.findFirst({
      where: { userId: user.id, bundleId, status: "COMPLETED" },
    });
    if (existing) {
      return NextResponse.json({ error: "Already purchased" }, { status: 400 });
    }

    // Create Razorpay order
    const order = await razorpay.orders.create({
      amount: bundle.price,
      currency: "INR",
      receipt: `bundle_${bundleId}_${Date.now()}`,
      notes: { bundleId, userId: user.id },
    });

    // Save pending purchase
    await prisma.purchase.create({
      data: {
        userId: user.id,
        bundleId,
        razorpayOrderId: order.id,
        amount: bundle.price,
        status: "PENDING",
      },
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    });
  } catch (err) {
    console.error("Create order error:", err);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
