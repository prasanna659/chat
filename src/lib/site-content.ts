import { prisma } from "./prisma";

export const DEFAULT_CONTENT: Record<string, string> = {
  hero_title: "Build Smarter Chatbots, Faster",
  hero_subtitle: "Premium Bundle Packs",
  hero_description:
    "Get instant access to professionally crafted chatbot templates, scripts, and digital assets. Everything you need to launch your AI-powered chatbot today.",
  hero_cta_primary: "Browse Bundles",
  hero_cta_secondary: "Learn More",
  features_title: "Why Choose BotBundle?",
  features_subtitle: "Everything you need to build powerful chatbots",
  feature_1_title: "Instant Access",
  feature_1_desc: "Get immediate access to all assets via Google Drive after purchase.",
  feature_2_title: "Premium Quality",
  feature_2_desc: "Professionally crafted templates and scripts by industry experts.",
  feature_3_title: "Regular Updates",
  feature_3_desc: "Bundles are updated regularly with new content and improvements.",
  feature_4_title: "Secure Payments",
  feature_4_desc: "All transactions are secured with Razorpay's payment gateway.",
  testimonials_title: "What Our Customers Say",
  about_title: "About BotBundle",
  about_description:
    "BotBundle is the go-to marketplace for chatbot builders. We provide high-quality digital asset packs that help developers and businesses create powerful chatbots without starting from scratch.",
  footer_tagline: "Premium chatbot assets for modern builders.",
  footer_copyright: `© ${new Date().getFullYear()} BotBundle. All rights reserved.`,
};

export async function getSiteContent(): Promise<Record<string, string>> {
  const rows = await prisma.siteContent.findMany();
  const db: Record<string, string> = {};
  rows.forEach((r) => (db[r.key] = r.value));
  return { ...DEFAULT_CONTENT, ...db };
}

export async function upsertSiteContent(key: string, value: string) {
  return prisma.siteContent.upsert({
    where: { key },
    update: { value },
    create: { key, value },
  });
}
