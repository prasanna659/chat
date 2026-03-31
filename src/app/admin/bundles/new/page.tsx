import { BundleForm } from "@/components/bundle-form";

export default function NewBundlePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">New Bundle</h1>
        <p className="text-muted-foreground">Create a new bundle pack</p>
      </div>
      <BundleForm mode="create" />
    </div>
  );
}
