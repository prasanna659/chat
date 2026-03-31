import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { BundleForm } from "@/components/bundle-form";

export default async function EditBundlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bundle = await prisma.bundle.findUnique({ where: { id } });
  if (!bundle) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Edit Bundle</h1>
        <p className="text-muted-foreground">Update bundle details</p>
      </div>
      <BundleForm
        mode="edit"
        initialData={{
          id: bundle.id,
          title: bundle.title,
          shortDescription: bundle.shortDescription,
          description: bundle.description,
          price: bundle.price,
          thumbnailUrl: bundle.thumbnailUrl ?? "",
          driveLink: bundle.driveLink,
          isPublished: bundle.isPublished,
        }}
      />
    </div>
  );
}
