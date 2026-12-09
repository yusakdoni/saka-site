import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/content/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Website Perusahaan, Dashboard & Pengadaan IT | SAKA Jakarta", template: `%s | ${site.shortName}` },
  description: site.description,
  applicationName: site.name,
  verification: { google: "sFt0C897MJc-dog1ZODv5vLXVBSMln8wd9etYma9HG8" },

  openGraph: { title: "SAKA — Solusi IT & Pengadaan Bisnis", description: site.description, url: site.url, siteName: site.name, locale: "id_ID", type: "website", images: [{url:"/images/brand/logo.png",alt:"Logo SAKA"}] },
  twitter: { card: "summary_large_image", title: "SAKA — Solusi IT & Pengadaan Bisnis", description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

const organizationSchema = {
  "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url,
  email: site.contact.email, telephone: "+" + site.contact.whatsappLink, logo: site.url + "/images/brand/logo.png",
  address: { "@type": "PostalAddress", streetAddress: "Ruko Grand Pasar Minggu, Jl. Rawa Bambu Raya No. 88L", addressLocality: "Jakarta Selatan", addressRegion: "DKI Jakarta", postalCode: "12520", addressCountry: "ID" },
  description: site.description,
  sameAs: [site.socials.linkedin, site.socials.instagram],
};
const websiteSchema = { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url, inLanguage: "id-ID" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="id" className={inter.variable}><body className="flex min-h-screen flex-col font-sans"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}/><a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Lewati ke konten utama</a><Header/><main id="main-content" className="flex-1">{children}</main><Footer/><Analytics/></body></html>;
}
