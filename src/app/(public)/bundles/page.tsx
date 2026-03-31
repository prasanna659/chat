import { BundleCard } from "@/components/bundle-card";
import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

export const revalidate = 60;

export default async function BundlesPage() {
  const { userId } = await auth();

  const [bundles, purchases] = await Promise.all([
    prisma.bundle.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: "desc" },
    }),
    userId
      ? prisma.purchase.findMany({
          where: {
            user: { clerkId: userId },
            status: "COMPLETED",
          },
          select: { bundleId: true, bundle: { select: { driveLink: true } } },
        })
      : Promise.resolve([]),
  ]);

  const purchasedMap = new Map(purchases.map((p) => [p.bundleId, p.bundle.driveLink]));

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-3">All Bundle Packs</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Browse our complete collection of premium chatbot asset packs. One-time purchase, lifetime access.
        </p>
      </div>

      {bundles.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <p className="text-lg">No bundles available yet. Check back soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bundles.map((b) => (
            <BundleCard
              key={b.id}
              bundle={b}
              isPurchased={purchasedMap.has(b.id)}
              driveLink={purchasedMap.get(b.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
