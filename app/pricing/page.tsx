"use client";
import { useState } from "react";
import PageHero from "@/components/PageHero";
import FAQ from "@/components/FAQ";
import PlanCard from "@/components/PlanCard";
import ScrollMotion from "@/components/ScrollMotion";
import Link from "next/link";

export default function PricingPage() {
  const [yearly,setYearly]=useState(false);
  return <ScrollMotion>
    <PageHero animated eyebrow="Pricing" title="Simple Pricing. Powerful Customization." description="Start free and choose more capability when future plans become available."/>
    <section className="section"><div className="container-site">
      <div className="hero-in mb-8 flex justify-center" style={{animationDelay:"650ms"}}><div className="relative isolate grid grid-cols-2 rounded-full border border-[#E8E8E8] p-1">
        <span aria-hidden="true" className={`absolute inset-y-1 left-1 -z-10 w-[calc(50%-4px)] rounded-full bg-[#111] transition-transform duration-500 ease-[cubic-bezier(.3,1.35,.5,1)] ${yearly?"translate-x-full":""}`}/>
        {[["Monthly",false],["Yearly",true]].map(([label,value]) => <button key={label as string} type="button" aria-pressed={yearly===value} onClick={()=>setYearly(value as boolean)} className={`btn-fx btn-flat min-h-11 rounded-full px-5 text-sm font-semibold ${yearly===value?"text-white":"text-[#666]"}`}>{label}</button>)}
      </div></div>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">{[
        {name:"FREE",price:"$0",desc:"Current plan",cta:"Install Free",active:true,items:["Flexible product option setup","Shopify storefront integration","Live option preview"]},
        {name:"PRO",price:"Coming Soon",desc:"Future paid plan",cta:"Join the update list",active:false,items:["Advanced plans may add more capability","Final limits and pricing to be confirmed"]},
        {name:"ENTERPRISE",price:"Coming Soon",desc:"Future plan",cta:"Contact Sales",active:false,items:["Tailored requirements","Commercial availability to be confirmed"]},
      ].map((p,i)=><PlanCard key={p.name} order={i} featured={p.active} items={p.items} header={<>
        <div className="flex min-h-7 flex-wrap items-center justify-between gap-x-3 gap-y-1"><h2 className="text-sm font-bold">{p.name}</h2>{!p.active&&<span className="plan-badge rounded-full bg-[#FFF1E5] px-2 py-1 text-[11px] font-bold text-[#B65D12]">COMING SOON</span>}</div>
        <p className="plan-price mt-4 sm:mt-6 text-[1.7rem] min-[320px]:text-3xl font-bold xl:text-4xl">{p.price}</p>
        <p className="mt-2 text-sm text-[#666]">{p.desc}{p.active&&<> · <span key={String(yearly)} className="value-tick">{yearly?"billed as available":"always free"}</span></>}</p>
      </>}>{p.name==="ENTERPRISE"?<Link href="/contact" className="btn btn-outline w-full">{p.cta}</Link>:<a href={i===0?"https://apps.shopify.com/":"/contact"} className="btn btn-primary w-full">{p.cta}</a>}</PlanCard>)}</div>
    </div></section>
    <section className="section bg-[#FAFAFA]"><div className="container-site max-w-4xl"><h2 data-heading className="mb-6 text-2xl font-bold sm:mb-8 sm:text-3xl">Pricing FAQs</h2><div data-reveal><FAQ items={[{question:"Is the Free plan currently available?",answer:"The website presents the currently available Free plan. Paid plan details are not published until confirmed."},{question:"Can I switch billing terms?",answer:"Billing management will depend on the Shopify app plan configuration. No checkout or fake billing is provided on this website."},{question:"How are future plans handled?",answer:"The monthly and yearly controls are previews only. Final plan pricing and availability have not been invented."}]}/></div></div></section>
  </ScrollMotion>;
}
