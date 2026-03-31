import { getOrCreateUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatPrice, formatDate } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingBag, DollarSign, Package } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const user = await getOrCreateUser();
  if (!user) redirect("/sign-in");

  const purchases = await prisma.purchase.findMany({
    where: { userId: user.id, status: "COMPLETED" },
    include: { bundle: true },
    orderBy: { purchasedAt: "desc" },
    take: 5,
  });

  const totalSpent = purchases.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {user.name?.split(" ")[0] ?? "there"} 👋</h1>
        <p className="text-muted-foreground">Here&apos;s your account overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Purchases</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{purchases.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPrice(totalSpent)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Bundles Owned</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{purchases.length}</div>
          </CardContent>
        </Card>
      </div>

      {purchases.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Recent Purchases</h2>
            <Link href="/dashboard/purchases" className="text-sm text-primary hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {purchases.map((p) => (
              <div key={p.id} className="flex items-center justify-between p-4 border rounded-lg bg-card">
                <div>
                  <p className="font-medium">{p.bundle.title}</p>
                  <p className="text-sm text-muted-foreground">{formatDate(p.purchasedAt)}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-semibold">{formatPrice(p.amount)}</span>
                  <a href={p.bundle.driveLink} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline">
                    Access →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {purchases.length === 0 && (
        <div className="text-center py-16 border rounded-xl bg-muted/20">
          <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-semibold mb-2">No purchases yet</h3>
          <p className="text-muted-foreground mb-4">Browse our bundles and get started!</p>
          <Link href="/bundles" className="text-primary hover:underline font-medium">Browse Bundles →</Link>
        </div>
      )}
    </div>
  );
}
