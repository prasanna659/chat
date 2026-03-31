import Link from "next/link";
import { Bot } from "lucide-react";

interface FooterProps {
  tagline?: string;
  copyright?: string;
}

export function Footer({ tagline, copyright }: FooterProps) {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-3">
              <Bot className="h-5 w-5 text-primary" />
              BotBundle
            </Link>
            <p className="text-sm text-muted-foreground">{tagline ?? "Premium chatbot assets for modern builders."}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/bundles" className="hover:text-primary transition-colors">All Bundles</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary transition-colors">My Account</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="mailto:support@botbundle.com" className="hover:text-primary transition-colors">support@botbundle.com</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t text-center text-sm text-muted-foreground">
          {copyright ?? `© ${new Date().getFullYear()} BotBundle. All rights reserved.`}
        </div>
      </div>
    </footer>
  );
}
