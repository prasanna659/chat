import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Application configuration</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Environment Variables</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>All sensitive configuration is managed via environment variables in your <code className="bg-muted px-1 rounded">.env</code> file.</p>
          <ul className="list-disc list-inside space-y-1">
            <li><code className="bg-muted px-1 rounded">DATABASE_URL</code> – PostgreSQL connection string</li>
            <li><code className="bg-muted px-1 rounded">CLERK_SECRET_KEY</code> – Clerk backend secret</li>
            <li><code className="bg-muted px-1 rounded">RAZORPAY_KEY_ID</code> / <code className="bg-muted px-1 rounded">RAZORPAY_KEY_SECRET</code> – Payment keys</li>
            <li><code className="bg-muted px-1 rounded">RAZORPAY_WEBHOOK_SECRET</code> – Webhook verification</li>
            <li><code className="bg-muted px-1 rounded">ADMIN_CLERK_USER_ID</code> – Your Clerk user ID for admin access</li>
          </ul>
          <p className="mt-4">To get your Clerk User ID: sign in → open Clerk Dashboard → Users → copy your user ID.</p>
        </CardContent>
      </Card>
    </div>
  );
}
