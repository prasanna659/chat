import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const bundleSchema = z.object({
  title: z.string().min(1),
  shortDescription: z.string().min(1).max(200),
  description: z.string().min(1),
  price: z.number().int().min(1),
  thumbnailUrl: z.string().url().or(z.literal("")).optional(),
  driveLink: z.string().url(),
  isPublished: z.boolean(),
});

export async function POST(req: NextRequest) {
  try {
    await requireAdmin();
    const body = await req.json();
    const data = bundleSchema.parse(body);

    const bundle = await prisma.bundle.create({
      data: {
        ...data,
        thumbnailUrl: data.thumbnailUrl || null,
      },
    });

    return NextResponse.json(bundle, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.errors }, { status: 400 });
    }
    return NextResponse.json({ error: "Unauthorized or server error" }, { status: 500 });
  }
}
