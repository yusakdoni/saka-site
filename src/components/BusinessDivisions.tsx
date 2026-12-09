import Link from "next/link";
import { Code, Package, Building2 } from "lucide-react";
import { site } from "@/content/site";
const divisions = [
  {title:"IT Solutions", icon:Code, description:"Website korporat dan evaluasi dashboard bisnis. Ruang lingkup disepakati sebelum implementasi.", href:"/services#it", label:"Explore IT Solutions"},
  {title:"General Procurement & Trading", icon:Package, description:"Perangkat IT dan kebutuhan kantor berbasis order. Ketersediaan, spesifikasi dan garansi dikonfirmasi sebelum penawaran.", href:"/services#procurement", label:"Explore Procurement"},
  {title:"Building Maintenance & Minor Construction", icon:Building2, description:"Lini dalam pengembangan. Inquiry awal saja; pekerjaan belum ditawarkan sampai perizinan, partner dan kesiapan delivery terverifikasi.", href:`https://wa.me/${site.contact.whatsappLink}?text=${encodeURIComponent("Halo SAKA, saya ingin menyampaikan inquiry kebutuhan fasilitas.")}`, label:"Discuss Requirements"}
];
export default function BusinessDivisions(){
 return <section className="section-y relative overflow-hidden bg-gradient-to-br from-white via-soft to-blue-50"><div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.04] bg-[url(/images/brand/pattern.png)] bg-repeat bg-[length:360px]"/><div className="container-page relative"><p className="mb-2 text-sm font-semibold uppercase tracking-wide text-accent">Business divisions</p><h2 className="mb-8 text-3xl font-bold tracking-tight text-ink md:text-4xl">Tiga lini bisnis SAKA</h2><div className="grid gap-5 md:grid-cols-3">{divisions.map(({title,icon:Icon,description,href,label})=><article key={title} className="flex flex-col rounded-xl2 border border-line bg-white/80 p-7 shadow-sm backdrop-blur"><Icon size={36} className="mb-5 text-accent" aria-hidden="true"/><h3 className="mb-3 text-xl font-semibold text-ink">{title}</h3><p className="mb-6 flex-1 text-sm leading-relaxed text-muted">{description}</p><Link href={href} className="font-semibold text-accent">{label} →</Link></article>)}</div></div></section>
}
