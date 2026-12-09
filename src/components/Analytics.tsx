"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
const enabled = /^G-[A-Z0-9]+$/.test(id);
type AnalyticsWindow = Window & { dataLayer?: unknown[][]; gtag?: (...args: unknown[]) => void };
const consentKey = "saka-analytics-consent";
const eventNames = ["whatsapp_click","email_click","request_quotation","generate_lead"] as const;
export type ConversionEvent = typeof eventNames[number];
export function trackConversion(event: ConversionEvent) {
  if (!enabled || !eventNames.includes(event) || localStorage.getItem(consentKey) !== "granted") return;
  (window as AnalyticsWindow).gtag?.("event", event, {page_location:window.location.origin+window.location.pathname,page_referrer:""});
}

export default function Analytics() {
  const path = usePathname();
  const [consent,setConsent] = useState<string|null>(null);
  const [loaded,setLoaded] = useState(false);
  useEffect(()=>{ if(enabled) setConsent(localStorage.getItem(consentKey) || "pending"); },[]);
  useEffect(()=>{
    if (!enabled || consent !== "granted") return;
    const w = window as AnalyticsWindow;
    w.dataLayer = w.dataLayer || [];
    if (!w.gtag) w.gtag = (...args: unknown[])=>w.dataLayer?.push(args);
    w.gtag("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    w.gtag("js",new Date());
    w.gtag("config",id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});
    const script = document.createElement("script"); script.async=true; script.src="https://www.googletagmanager.com/gtag/js?id="+id;
    document.head.appendChild(script); setLoaded(true);
    return ()=>{script.remove();};
  },[consent]);
  useEffect(()=>{
    if(!loaded || consent!=="granted")return;
    let referrer = ""; try { if(document.referrer) referrer = new URL(document.referrer).origin; } catch {}
    (window as AnalyticsWindow).gtag?.("event","page_view",{page_location:window.location.origin+path,page_referrer:referrer});
  },[path,loaded,consent]);
  useEffect(()=>{
    if(consent!=="granted")return;
    const listener=(event:MouseEvent)=>{
      const target=event.target instanceof Element ? event.target.closest("a,button") : null;
      if(!target)return;
      const href=target.getAttribute("href") || "";
      if(href.startsWith("https://wa.me/"))trackConversion("whatsapp_click");
      else if(href.startsWith("mailto:"))trackConversion("email_click");
      else if(href==="/contact" || href.startsWith("/contact?") || target.getAttribute("data-conversion")==="quotation")trackConversion("request_quotation");
    };
    document.addEventListener("click",listener);
    return()=>document.removeEventListener("click",listener);
  },[consent]);
  function choose(value:string){localStorage.setItem(consentKey,value);setConsent(value);}
  if(!enabled || consent!=="pending")return null;
  return <aside aria-label="Pilihan analitik" className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-lg rounded-xl border border-line bg-white p-4 shadow-lg"><p className="text-sm text-ink">Izinkan analitik opsional untuk membantu kami memahami penggunaan website? Formulir tetap berfungsi jika ditolak.</p><div className="mt-3 flex flex-wrap gap-2"><button onClick={()=>choose("granted")} className="rounded-lg bg-accent px-4 py-2 text-sm text-white">Izinkan</button><button onClick={()=>choose("denied")} className="rounded-lg border border-line px-4 py-2 text-sm">Tolak</button></div></aside>;
}
