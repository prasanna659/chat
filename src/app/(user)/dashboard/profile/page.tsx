import { getOrCreateUser } from "@/lib/auth";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserProfile } from "@clerk/nextjs";

export default async function ProfilePage() {
  const user = await getOrCreateUser();
  if (!user) redirect("/sign-in");

  const clerkUser = await currentUser();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Profile</h1>
        <p className="text-muted-foreground">Manage your account settings</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account Info</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-3">
            {clerkUser?.imageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={clerkUser.imageUrl} alt="Avatar" className="h-14 w-14 rounded-full object-cover" />
            )}
            <div>
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <p className="text-xs text-muted-foreground capitalize mt-0.5">Role: {user.role.toLowerCase()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="rounded-xl overflow-hidden border">
        <UserProfile routing="hash" />
      </div>
    </div>
  );
}
