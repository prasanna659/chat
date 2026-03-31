import { prisma } from "@/lib/prisma";
import { formatPrice, formatDate } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, ShoppingCart, Package, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default async function AdminDashboard() {
  const [totalRevenue, totalOrders, totalBundles, recentSales, publishedBundles] = await Promise.all([
    prisma.purchase.aggregate({
      where: { status: "COMPLETED" },
      _sum: { amount: true },
    }),
    prisma.purchase.count({ where: { status: "COMPLETED" } }),
    prisma.bundle.count(),
    prisma.purchase.findMany({
      where: { status: "COMPLETED" },
      include: { user: true, bundle: true },
      orderBy: { purchasedAt: "desc" },
      take: 10,
    }),
    prisma.bundle.count({ where: { isPublished: true } }),
  ]);

  const stats = [
    {
      title: "Total Revenue",
      value: formatPrice(totalRevenue._sum.amount ?? 0),
      icon: DollarSign,
      desc: "All time",
    },
    {
      title: "Total Orders",
      value: totalOrders.toString(),
      icon: ShoppingCart,
      desc: "Completed payments",
    },
    {
      title: "Total Bundles",
      value: totalBundles.toString(),
      icon: Package,
      desc: `${publishedBundles} published`,
    },
    {
      title: "Avg. Order Value",
      value: totalOrders > 0 ? formatPrice(Math.round((totalRevenue._sum.amount ?? 0) / totalOrders)) : "₹0",
      icon: TrendingUp,
      desc: "Per transaction",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your BotBundle store</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{s.title}</CardTitle>
              <s.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{s.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{s.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">Recent Sales</h2>
        {recentSales.length === 0 ? (
          <p className="text-muted-foreground text-sm">No sales yet.</p>
        ) : (
          <div className="border rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-4 py-3 font-medium">Customer</th>
                  <th className="text-left px-4 py-3 font-medium">Bundle</th>
                  <th className="text-left px-4 py-3 font-medium">Amount</th>
                  <th className="text-left px-4 py-3 font-medium">Date</th>
                  <th className="text-left px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {recentSales.map((sale) => (
                  <tr key={sale.id} className="bg-card hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium">{sale.user.name ?? "—"}</p>
                        <p className="text-xs text-muted-foreground">{sale.user.email}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">{sale.bundle.title}</td>
                    <td className="px-4 py-3 font-semibold">{formatPrice(sale.amount)}</td>
                    <td className="px-4 py-3 text-muted-foreground">{formatDate(sale.purchasedAt)}</td>
                    <td className="px-4 py-3">
                      <Badge variant="success">Completed</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
