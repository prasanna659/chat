"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2, Save, RotateCcw } from "lucide-react";

interface Field {
  key: string;
  label: string;
  multiline: boolean;
}

interface Section {
  title: string;
  fields: Field[];
}

interface ContentEditorProps {
  sections: Section[];
  content: Record<string, string>;
  defaults: Record<string, string>;
}

export function ContentEditor({ sections, content, defaults }: ContentEditorProps) {
  const [values, setValues] = useState<Record<string, string>>(content);
  const [saving, setSaving] = useState<string | null>(null);

  const handleSave = async (key: string) => {
    setSaving(key);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, value: values[key] }),
      });
      if (res.ok) {
        toast.success("Saved!");
      } else {
        toast.error("Failed to save");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setSaving(null);
    }
  };

  const handleSaveAll = async () => {
    setSaving("all");
    try {
      const entries = Object.entries(values);
      await Promise.all(
        entries.map(([key, value]) =>
          fetch("/api/admin/content", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ key, value }),
          })
        )
      );
      toast.success("All content saved!");
    } catch {
      toast.error("Failed to save some fields");
    } finally {
      setSaving(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-end">
        <Button onClick={handleSaveAll} disabled={saving === "all"} className="gap-2">
          {saving === "all" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save All Changes
        </Button>
      </div>

      {sections.map((section) => (
        <div key={section.title} className="border rounded-xl p-6 space-y-5">
          <h2 className="text-lg font-semibold border-b pb-3">{section.title}</h2>
          {section.fields.map((field) => (
            <div key={field.key} className="space-y-2">
              <Label htmlFor={field.key}>{field.label}</Label>
              <div className="flex gap-2">
                {field.multiline ? (
                  <Textarea
                    id={field.key}
                    value={values[field.key] ?? ""}
                    onChange={(e) => setValues((v) => ({ ...v, [field.key]: e.target.value }))}
                    rows={3}
                    className="flex-1"
                  />
                ) : (
                  <Input
                    id={field.key}
                    value={values[field.key] ?? ""}
                    onChange={(e) => setValues((v) => ({ ...v, [field.key]: e.target.value }))}
                    className="flex-1"
                  />
                )}
                <div className="flex flex-col gap-1">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleSave(field.key)}
                    disabled={saving === field.key}
                    title="Save this field"
                  >
                    {saving === field.key ? <Loader2 className="h-3 w-3 animate-spin" /> : <Save className="h-3 w-3" />}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setValues((v) => ({ ...v, [field.key]: defaults[field.key] ?? "" }))}
                    title="Reset to default"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
