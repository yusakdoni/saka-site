import type { Metadata } from "next";
import { services } from "@/content/services";
import ServiceCard from "@/components/ServiceCard";
import BusinessDivisions from "@/components/BusinessDivisions";
export const metadata: Metadata = {title:"Jasa Website, Dashboard & Pengadaan IT",description:"Diskusikan pembuatan website company profile, dashboard laporan bisnis dan pengadaan laptop, printer atau perangkat IT perusahaan. Ajukan permintaan penawaran.",alternates:{canonical:"/services"}};
export default function ServicesPage(){
 return <><section className="container-page py-12 md:py-20"><h1 className="mb-4 text-4xl font-bold text-ink md:text-5xl">Produk & Layanan</h1><p className="max-w-2xl text-muted">Pilih kebutuhan bisnis Anda. Penawaran hanya diberikan setelah ruang lingkup, ketersediaan dan kelayakan dikonfirmasi.</p></section><BusinessDivisions/><div className="container-page section-y space-y-12"><section id="it" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold text-ink">IT Solutions</h2><div className="grid gap-6 sm:grid-cols-2">{services.filter(s=>s.slug!=="it-procurement").map(s=><ServiceCard key={s.slug} service={s}/>)}</div></section><section id="procurement" className="scroll-mt-24"><h2 className="mb-5 text-2xl font-bold text-ink">General Procurement & Trading</h2><div className="grid gap-6 sm:grid-cols-2">{services.filter(s=>s.slug==="it-procurement").map(s=><ServiceCard key={s.slug} service={s}/>)}</div></section></div></>
}
