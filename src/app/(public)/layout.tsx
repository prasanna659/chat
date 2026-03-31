import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { getSiteContent } from "@/lib/site-content";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const content = await getSiteContent();
  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer tagline={content.footer_tagline} copyright={content.footer_copyright} />
    </>
  );
}
