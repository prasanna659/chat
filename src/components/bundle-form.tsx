"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const schema = z.object({
  title: z.string().min(1, "Title is required"),
  shortDescription: z.string().min(1, "Short description is required").max(200),
  description: z.string().min(1, "Description is required"),
  price: z.coerce.number().min(1, "Price must be at least ₹1"),
  thumbnailUrl: z.string().url("Must be a valid URL").or(z.literal("")),
  driveLink: z.string().url("Must be a valid Google Drive URL"),
  isPublished: z.boolean(),
});

type FormData = z.infer<typeof schema>;

interface BundleFormProps {
  initialData?: Partial<FormData> & { id?: string };
  mode: "create" | "edit";
}

export function BundleForm({ initialData, mode }: BundleFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: initialData?.title ?? "",
      shortDescription: initialData?.shortDescription ?? "",
      description: initialData?.description ?? "",
      price: initialData?.price ? initialData.price / 100 : 0,
      thumbnailUrl: initialData?.thumbnailUrl ?? "",
      driveLink: initialData?.driveLink ?? "",
      isPublished: initialData?.isPublished ?? false,
    },
  });

  const isPublished = watch("isPublished");

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const payload = { ...data, price: Math.round(data.price * 100) };
      const url = mode === "create" ? "/api/admin/bundles" : `/api/admin/bundles/${initialData?.id}`;
      const method = mode === "create" ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast.success(mode === "create" ? "Bundle created!" : "Bundle updated!");
        router.push("/admin/bundles");
        router.refresh();
      } else {
        const err = await res.json();
        toast.error(err.error ?? "Failed to save bundle");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
      <div className="space-y-2">
        <Label htmlFor="title">Title *</Label>
        <Input id="title" {...register("title")} placeholder="e.g. Ultimate Chatbot Starter Pack" />
        {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="shortDescription">Short Description * <span className="text-muted-foreground text-xs">(max 200 chars)</span></Label>
        <Input id="shortDescription" {...register("shortDescription")} placeholder="Brief one-liner shown on cards" />
        {errors.shortDescription && <p className="text-sm text-destructive">{errors.shortDescription.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Full Description *</Label>
        <Textarea id="description" {...register("description")} rows={6} placeholder="Detailed description of what's included..." />
        {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="price">Price (INR) *</Label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
          <Input id="price" type="number" step="0.01" {...register("price")} className="pl-7" placeholder="499" />
        </div>
        {errors.price && <p className="text-sm text-destructive">{errors.price.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="thumbnailUrl">Thumbnail Image URL</Label>
        <Input id="thumbnailUrl" {...register("thumbnailUrl")} placeholder="https://..." />
        {errors.thumbnailUrl && <p className="text-sm text-destructive">{errors.thumbnailUrl.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="driveLink">Google Drive Link *</Label>
        <Input id="driveLink" {...register("driveLink")} placeholder="https://drive.google.com/drive/folders/..." />
        <p className="text-xs text-muted-foreground">Make sure the folder is set to &quot;Anyone with the link can view&quot;</p>
        {errors.driveLink && <p className="text-sm text-destructive">{errors.driveLink.message}</p>}
      </div>

      <div className="flex items-center gap-3">
        <Switch
          id="isPublished"
          checked={isPublished}
          onCheckedChange={(v) => setValue("isPublished", v)}
        />
        <Label htmlFor="isPublished">Published (visible to users)</Label>
      </div>

      <div className="flex gap-3">
        <Button type="submit" disabled={loading}>
          {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
          {mode === "create" ? "Create Bundle" : "Save Changes"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
      </div>
    </form>
  );
}
