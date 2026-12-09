import type { Metadata } from "next";
import { publishedPortfolio } from "@/content/portfolio";
import PortfolioCard from "@/components/PortfolioCard";

export const metadata: Metadata = {
  title: "Portofolio Internal",
  alternates: { canonical: "/portfolio" },
  description: "Lihat website resmi SAKA sebagai pekerjaan internal. Visual antarmuka adalah ilustrasi demonstrasi.",
};

export default function PortfolioPage() {
  return (
    <div className="section-y">
      <div className="container-page">
        <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">Portofolio SAKA</p>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-ink md:text-5xl">Pekerjaan Internal SAKA</h1>
          <p className="text-base leading-relaxed text-muted md:text-lg">Website resmi SAKA adalah pekerjaan internal yang dapat dilihat langsung. Visual antarmuka merupakan ilustrasi demonstrasi.</p>
        </div>
        <div className="grid gap-7 lg:grid-cols-2">{publishedPortfolio.map((item) => <PortfolioCard key={item.slug} item={item} />)}</div>
        <div className="mx-auto mt-10 max-w-4xl rounded-xl border border-line bg-soft px-5 py-4 text-center"><p className="text-xs leading-relaxed text-muted md:text-sm"><strong className="text-ink">Privasi klien:</strong> Visual antarmuka merupakan ilustrasi demonstrasi, bukan bukti hasil klien.</p></div>
      </div>
    </div>
  );
}
