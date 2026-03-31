import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BundleCard } from "@/components/bundle-card";
import { getSiteContent } from "@/lib/site-content";
import { prisma } from "@/lib/prisma";
import { ArrowRight, Zap, Star, Shield, RefreshCw } from "lucide-react";

export const revalidate = 60;

const FEATURE_ICONS = [Zap, Star, Shield, RefreshCw];

export default async function HomePage() {
  const [content, bundles] = await Promise.all([
    getSiteContent(),
    prisma.bundle.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
  ]);

  const features = [
    { title: content.feature_1_title, desc: content.feature_1_desc },
    { title: content.feature_2_title, desc: content.feature_2_desc },
    { title: content.feature_3_title, desc: content.feature_3_desc },
    { title: content.feature_4_title, desc: content.feature_4_desc },
  ];

  const testimonials = [
    { name: "Rahul S.", role: "Chatbot Developer", text: "BotBundle saved me weeks of work. The templates are top-notch!", rating: 5 },
    { name: "Priya M.", role: "Digital Marketer", text: "Incredible value for money. Got my chatbot live in a day.", rating: 5 },
    { name: "Arjun K.", role: "Startup Founder", text: "The quality of assets is unmatched. Highly recommend!", rating: 5 },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/10 py-24 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
            <Zap className="h-3.5 w-3.5" />
            {content.hero_subtitle}
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 max-w-3xl mx-auto">
            {content.hero_title}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            {content.hero_description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/bundles">
              <Button size="lg" className="gap-2">
                {content.hero_cta_primary} <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline">{content.hero_cta_secondary}</Button>
            </Link>
          </div>
        </div>
        {/* Decorative blobs */}
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      </section>

      {/* Featured Bundles */}
      {bundles.length > 0 && (
        <section className="py-20 container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Featured Bundles</h2>
            <p className="text-muted-foreground">Hand-picked packs to supercharge your chatbot projects</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bundles.map((b) => (
              <BundleCard key={b.id} bundle={b} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/bundles">
              <Button variant="outline" size="lg" className="gap-2">
                View All Bundles <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      )}

      {/* Features */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">{content.features_title}</h2>
            <p className="text-muted-foreground">{content.features_subtitle}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => {
              const Icon = FEATURE_ICONS[i];
              return (
                <div key={i} className="bg-background rounded-xl p-6 shadow-sm border text-center">
                  <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">{content.testimonials_title}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-card border rounded-xl p-6 shadow-sm">
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4 italic">&ldquo;{t.text}&rdquo;</p>
              <div>
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Build Better Chatbots?</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Join hundreds of developers and businesses using BotBundle to ship faster.
          </p>
          <Link href="/bundles">
            <Button size="lg" variant="secondary" className="gap-2">
              Browse All Bundles <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
