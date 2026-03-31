import { getOrCreateUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatPrice, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Package } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import Image from "next/image";

export default async function PurchasesPage({
  searchParams,
}: {
  searchParams: Promise<{ success?: string; bundle?: string }>;
}) {
  const params = await searchParams;
  const user = await getOrCreateUser();
  if (!user) redirect("/sign-in");

  const purchases = await prisma.purchase.findMany({
    where: { userId: user.id, status: "COMPLETED" },
    include: { bundle: true },
    orderBy: { purchasedAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">My Purchases</h1>
        <p className="text-muted-foreground">All your purchased bundle packs</p>
      </div>

      {params.success === "true" && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
          <div className="text-green-600 text-xl">🎉</div>
          <div>
            <p className="font-semibold text-green-800">Payment Successful!</p>
            <p className="text-sm text-green-700">Your bundle is now available below. Click &quot;Access Files&quot; to open your Google Drive folder.</p>
          </div>
        </div>
      )}

      {purchases.length === 0 ? (
        <div className="text-center py-16 border rounded-xl bg-muted/20">
          <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-semibold mb-2">No purchases yet</h3>
          <p className="text-muted-foreground mb-4">Your purchased bundles will appear here.</p>
          <Link href="/bundles" className="text-primary hover:underline font-medium">Browse Bundles →</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {purchases.map((p) => (
            <div key={p.id} className="border rounded-xl p-4 bg-card flex flex-col sm:flex-row gap-4">
              <div className="relative h-24 w-24 rounded-lg overflow-hidden bg-muted shrink-0">
                {p.bundle.thumbnailUrl ? (
                  <Image src={p.bundle.thumbnailUrl} alt={p.bundle.title} fill className="object-cover" />
                ) : (
                  <div className="flex items-center justify-center h-full text-3xl">📦</div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <h3 className="font-semibold text-lg">{p.bundle.title}</h3>
                  <Badge variant="success">Purchased</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{p.bundle.shortDescription}</p>
                <div className="flex items-center gap-4 mt-3 flex-wrap">
                  <span className="text-sm text-muted-foreground">Purchased on {formatDate(p.purchasedAt)}</span>
                  <span className="font-semibold">{formatPrice(p.amount)}</span>
                </div>
              </div>
              <div className="flex items-center shrink-0">
                <a
                  href={p.bundle.driveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  Access Files
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
