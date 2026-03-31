import { getSiteContent, DEFAULT_CONTENT } from "@/lib/site-content";
import { ContentEditor } from "./content-editor";

export default async function ContentPage() {
  const content = await getSiteContent();

  const sections = [
    {
      title: "Hero Section",
      fields: [
        { key: "hero_title", label: "Hero Title", multiline: false },
        { key: "hero_subtitle", label: "Hero Subtitle / Badge", multiline: false },
        { key: "hero_description", label: "Hero Description", multiline: true },
        { key: "hero_cta_primary", label: "Primary CTA Button", multiline: false },
        { key: "hero_cta_secondary", label: "Secondary CTA Button", multiline: false },
      ],
    },
    {
      title: "Features Section",
      fields: [
        { key: "features_title", label: "Section Title", multiline: false },
        { key: "features_subtitle", label: "Section Subtitle", multiline: false },
        { key: "feature_1_title", label: "Feature 1 Title", multiline: false },
        { key: "feature_1_desc", label: "Feature 1 Description", multiline: true },
        { key: "feature_2_title", label: "Feature 2 Title", multiline: false },
        { key: "feature_2_desc", label: "Feature 2 Description", multiline: true },
        { key: "feature_3_title", label: "Feature 3 Title", multiline: false },
        { key: "feature_3_desc", label: "Feature 3 Description", multiline: true },
        { key: "feature_4_title", label: "Feature 4 Title", multiline: false },
        { key: "feature_4_desc", label: "Feature 4 Description", multiline: true },
      ],
    },
    {
      title: "Testimonials & About",
      fields: [
        { key: "testimonials_title", label: "Testimonials Section Title", multiline: false },
        { key: "about_title", label: "About Title", multiline: false },
        { key: "about_description", label: "About Description", multiline: true },
      ],
    },
    {
      title: "Footer",
      fields: [
        { key: "footer_tagline", label: "Footer Tagline", multiline: false },
        { key: "footer_copyright", label: "Copyright Text", multiline: false },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Site Content</h1>
        <p className="text-muted-foreground">Edit all public-facing text on your website</p>
      </div>
      <ContentEditor sections={sections} content={content} defaults={DEFAULT_CONTENT} />
    </div>
  );
}
