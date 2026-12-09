import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Animations from "@/components/Animations";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "TAGCO | General Contracting in Riyadh",
    template: "%s | TAGCO",
  },
  description: site.description,
  openGraph: {
    title: "TAGCO | General Contracting in Riyadh",
    description: site.description,
    url: site.url,
    siteName: "TAGCO",
    locale: "en_SA",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "TAGCO, general contracting in Riyadh" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "TAGCO | General Contracting in Riyadh",
    description: site.description,
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#08335D",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Marks JS as available so reveal animations can start hidden */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=IBM+Plex+Sans+Arabic:wght@400;500&display=swap"
        />
      </head>
      <body>
        <a href="#main" className="sr-only z-[60] rounded-full bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <Animations />
      </body>
    </html>
  );
}
