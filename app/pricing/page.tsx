"use client";
import { useState } from "react";
import PageHero from "@/components/PageHero";
import FAQ from "@/components/FAQ";
import Link from "next/link";

export default function PricingPage() {
  const [yearly,setYearly]=useState(false);
  return <>
    <PageHero eyebrow="Pricing" title="Simple Pricing. Powerful Customization." description="Start free and choose more capability when future plans become available."/>
    <section className="section"><div className="container-site">
      <div className="mb-8 flex justify-center"><div className="rounded-full border border-[#E8E8E8] p-1"><button onClick={()=>setYearly(false)} className={`rounded-full px-4 py-2 text-sm ${!yearly?"bg-[#111] text-white":"text-[#666]"}`}>Monthly</button><button onClick={()=>setYearly(true)} className={`rounded-full px-4 py-2 text-sm ${yearly?"bg-[#111] text-white":"text-[#666]"}`}>Yearly</button></div></div>
      <div className="grid gap-5 lg:grid-cols-3">{[
        {name:"FREE",price:"$0",desc:"Current plan",cta:"Install Free",active:true,items:["Flexible product option setup","Shopify storefront integration","Live option preview"]},
        {name:"PRO",price:"Coming Soon",desc:"Future paid plan",cta:"Join the update list",active:false,items:["Advanced plans may add more capability","Final limits and pricing to be confirmed"]},
        {name:"ENTERPRISE",price:"Coming Soon",desc:"Future plan",cta:"Contact Sales",active:false,items:["Tailored requirements","Commercial availability to be confirmed"]},
      ].map((p,i)=><article key={p.name} className={`rounded-2xl border p-8 ${i===0?"border-2 border-[#ED801D]":"border-[#E8E8E8]"}`}><div className="flex items-center justify-between"><h2 className="text-sm font-bold">{p.name}</h2>{!p.active&&<span className="rounded-full bg-[#FFF1E5] px-2 py-1 text-[10px] font-bold text-[#B65D12]">COMING SOON</span>}</div><p className="mt-6 text-4xl font-bold">{p.price}</p><p className="mt-2 text-sm text-[#666]">{p.desc}{p.active&&" · "+(yearly?"billed as available":"always free")}</p><ul className="mt-7 min-h-32 space-y-3 text-sm">{p.items.map(x=><li key={x}>✓ &nbsp;{x}</li>)}</ul>{p.name==="ENTERPRISE"?<Link href="/contact" className="btn btn-outline mt-6 w-full">{p.cta}</Link>:<a href={i===0?"https://apps.shopify.com/":"/contact"} className="btn btn-primary mt-6 w-full">{p.cta}</a>}</article>)}</div>
    </div></section>
    <section className="section bg-[#FAFAFA]"><div className="container-site max-w-4xl"><h2 className="mb-8 text-3xl font-bold">Pricing FAQs</h2><FAQ items={[{question:"Is the Free plan currently available?",answer:"The website presents the currently available Free plan. Paid plan details are not published until confirmed."},{question:"Can I switch billing terms?",answer:"Billing management will depend on the Shopify app plan configuration. No checkout or fake billing is provided on this website."},{question:"How are future plans handled?",answer:"The monthly and yearly controls are previews only. Final plan pricing and availability have not been invented."}]}/></div></section>
  </>;
}
