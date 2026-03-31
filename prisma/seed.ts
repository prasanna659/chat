import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Seed sample bundles
  const bundles = [
    {
      title: "Ultimate Chatbot Starter Pack",
      shortDescription: "Everything you need to launch your first AI chatbot in hours.",
      description: "A comprehensive starter pack including 50+ chatbot conversation flows, NLP training data, integration guides for WhatsApp, Telegram, and web. Perfect for beginners and pros alike.",
      price: 49900, // ₹499
      driveLink: "https://drive.google.com/drive/folders/example1",
      isPublished: true,
    },
    {
      title: "E-Commerce Chatbot Bundle",
      shortDescription: "Pre-built flows for product discovery, cart recovery, and support.",
      description: "Complete e-commerce chatbot solution with product recommendation flows, abandoned cart recovery scripts, order tracking templates, and customer support automation.",
      price: 99900, // ₹999
      driveLink: "https://drive.google.com/drive/folders/example2",
      isPublished: true,
    },
    {
      title: "Lead Generation Bot Pack",
      shortDescription: "Capture and qualify leads 24/7 with these proven templates.",
      description: "High-converting lead generation chatbot templates for real estate, SaaS, coaching, and consulting businesses. Includes qualification scripts and CRM integration guides.",
      price: 79900, // ₹799
      driveLink: "https://drive.google.com/drive/folders/example3",
      isPublished: true,
    },
  ];

  for (const bundle of bundles) {
    await prisma.bundle.upsert({
      where: { id: bundle.title.toLowerCase().replace(/\s+/g, "-") },
      update: {},
      create: bundle,
    });
  }

  console.log("Seeding complete!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
