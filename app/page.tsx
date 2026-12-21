import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, CircleCheck, Layers3, Palette, SlidersHorizontal, Sparkles, Store, ToggleLeft } from "lucide-react";
import FeatureCard from "@/components/FeatureCard";
import FAQ from "@/components/FAQ";
import ScrollMotion from "@/components/ScrollMotion";
import ProductDemo from "@/components/ProductDemo";

const faqs = [
  { question: "What does VARIONZA do?", answer: "VARIONZA helps Shopify merchants add product customization options beyond standard Shopify variant limits." },
  { question: "Does VARIONZA work with my Shopify theme?", answer: "Storefront integration depends on theme support and the Shopify theme architecture. Theme compatibility should be tested before publishing." },
  { question: "Can I add a charge to a product option?", answer: "The product UI supports planned fixed or per-option additional charges. Availability in the public app depends on the implemented app functionality." },
  { question: "Is VARIONZA free?", answer: "A Free plan is available. Additional paid plans are marked as coming soon and do not include invented pricing." },
  { question: "Do customizations save to the cart?", answer: "Cart behavior depends on the Shopify app implementation and theme integration. The demo on this website is for preview only." },
];

export default function Home() {
  const features = [
    ["Dropdowns","Offer clear, organized choices for products with many options.",Layers3],
    ["Radio Buttons","Display mutually exclusive options in an easy-to-scan format.",CircleCheck],
    ["Color Swatches","Let shoppers choose colors with a visual, familiar control.",Palette],
    ["Conditional Logic","Display relevant options based on previous customer selections.",SlidersHorizontal],
    ["Checkboxes","Allow customers to add multiple optional extras.",ToggleLeft],
    ["Live Pricing","Show optional charges and update the displayed product total.",Sparkles],
  ] as const;

  return (
    <ScrollMotion>
      <section className="hero-grid overflow-hidden border-b border-[#E8E8E8]">
        <div className="container-site grid items-center gap-10 py-12 sm:py-16 xl:grid-cols-[.92fr_1.08fr] xl:gap-12 xl:py-24">
          <div className="min-w-0">
            <div className="hero-in mb-5 inline-flex items-center gap-2 rounded-full border border-[#FECFA5] bg-white px-3 py-1.5 text-xs font-bold text-[#B65D12]"><Sparkles size={14}/>Built for modern Shopify stores</div>
            <h1 className="max-w-[650px] text-[clamp(2.125rem,11.4vw,4.5rem)] font-bold leading-[1.08] tracking-tight">{["Break","Free","From","Shopify"].map((word,i) => <Fragment key={word}><span className="hero-word" style={{animationDelay:`${80+i*70}ms`}}>{word}</span>{" "}</Fragment>)}<span className="hero-accent text-[#ED801D]">Variant Limits.</span></h1>
            <p className="hero-in mt-6 max-w-xl text-base leading-7 text-[#666] sm:text-lg sm:leading-8" style={{animationDelay:"480ms"}}>Create unlimited product customization possibilities and give your customers the freedom to personalize every purchase with VARIONZA.</p>
            <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row" style={{animationDelay:"600ms"}}><a className="btn btn-primary" href="https://apps.shopify.com/" target="_blank" rel="noreferrer">Install on Shopify</a><Link className="btn btn-outline group" href="/features">Explore Features <ArrowRight size={16} className="ml-2 transition-transform duration-300 group-hover:translate-x-1"/></Link></div>
          </div>
          <div className="hero-demo-in min-w-0"><div className="hero-demo"><ProductDemo autoPlay /></div></div>
        </div>
      </section>

      <section className="border-b border-[#E8E8E8] bg-white py-6">
        <div className="container-site grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-4">
          {[["Beyond Standard Variants",Layers3],["Flexible Product Options",SlidersHorizontal],["Custom Pricing",CircleCheck],["Better Shopping Experience",Store]].map(([text,Icon],i) => {
            const I = Icon as typeof Layers3;
            return <div key={text as string} className="hero-in flex items-center gap-3 text-xs font-bold sm:text-sm md:justify-center" style={{animationDelay:`${720+i*90}ms`}}><I size={18} className="shrink-0 text-[#ED801D]"/>{text as string}</div>;
          })}
        </div>
      </section>

      <section className="section overflow-x-clip">
        <div className="container-site grid gap-5 sm:gap-8 lg:grid-cols-2">
          <div data-reveal="left" className="rounded-2xl border border-[#E8E8E8] p-6 sm:p-8"><p className="text-sm font-bold text-[#666]">STANDARD VARIANTS</p><h2 className="mt-3 text-2xl font-bold sm:text-3xl">The choice can stop at Shopify&apos;s limits.</h2><ul className="mt-6 space-y-4 text-[#666]">{["A fixed variant structure","Limited option combinations","Less room for personalization","More workarounds for custom products"].map(x => <li key={x} className="flex gap-3"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#BBB]"/>{x}</li>)}</ul></div>
          <div data-reveal="right" className="rounded-2xl bg-[#111] p-6 text-white sm:p-8"><p className="text-sm font-bold text-[#FECFA5]">WITH VARIONZA</p><h2 className="mt-3 text-2xl font-bold sm:text-3xl">Build a more flexible product experience.</h2><ul className="mt-6 space-y-4 text-white/75">{["Additional product option types","Optional custom information","Visual selections and swatches","A clearer path from choice to cart"].map(x => <li key={x} className="flex gap-3"><Check size={18} className="mt-1 shrink-0 text-[#ED801D]"/>{x}</li>)}</ul></div>
        </div>
      </section>

      <section className="section bg-[#FAFAFA]">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4"><div><p className="mb-3 text-sm font-bold text-[#ED801D]">FEATURE OVERVIEW</p><h2 data-heading className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">Every way to customize.</h2></div><Link href="/features" className="group py-1 text-sm font-bold text-[#ED801D]">View all features <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span></Link></div>
          <div data-stagger className="mt-10 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{features.map(([title,description,Icon]) => <FeatureCard key={title} icon={Icon} title={title} description={description}/>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <div className="mb-8 max-w-2xl"><p className="mb-3 text-sm font-bold text-[#ED801D]">INTERACTIVE PREVIEW</p><h2 data-heading className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">Try the customization experience.</h2></div>
          <div data-reveal><ProductDemo /></div>
        </div>
      </section>

      <section className="section bg-[#FAFAFA]">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center"><p className="mb-3 text-sm font-bold text-[#ED801D]">HOW IT WORKS</p><h2 data-heading className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">Start customizing in minutes.</h2></div>
          <div data-steps className="mt-10 grid gap-8 md:mt-12 md:grid-cols-3 md:gap-6">{[
            ["01","Install VARIONZA","Add VARIONZA to your Shopify store."],
            ["02","Create option sets","Build the choices and fields your products need."],
            ["03","Display on products","Assign options and test the storefront experience."],
          ].map(([num,title,text]) => <div key={num} className="relative border-t-2 border-[#E8E8E8] pt-5"><span data-step-line aria-hidden="true" className="absolute inset-x-0 -top-0.5 h-0.5 origin-left bg-[#ED801D]"/><span className="text-sm font-bold text-[#ED801D]">{num}</span><h3 className="mt-3 text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-7 text-[#666]">{text}</p></div>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <div><p className="mb-3 text-sm font-bold text-[#ED801D]">PRICING</p><h2 data-heading className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">Simple by design.</h2><p data-reveal className="mt-5 max-w-xl leading-8 text-[#666]">Start with the current Free plan. Future paid plans will be introduced clearly and without unsupported feature claims.</p></div>
          <div data-stagger className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border-2 border-[#ED801D] p-6 sm:p-7"><p className="text-sm font-bold">FREE</p><h3 className="mt-3 text-4xl font-bold">$0</h3><p className="mt-3 text-sm text-[#666]">Current plan</p><Link href="/pricing" className="btn btn-primary mt-6 w-full">Install Free</Link></div>
            <div className="rounded-2xl border border-[#E8E8E8] bg-[#FAFAFA] p-6 sm:p-7"><div className="flex justify-between"><p className="text-sm font-bold">PRO</p><span className="rounded-full bg-[#FFF1E5] px-2 py-1 text-[10px] font-bold text-[#B65D12]">COMING SOON</span></div><h3 className="mt-3 text-2xl font-bold">More capability</h3><p className="mt-3 text-sm text-[#666]">Future plan details will be published before launch.</p></div>
          </div>
        </div>
      </section>

      <section className="section bg-[#FAFAFA]"><div className="container-site max-w-4xl"><h2 data-heading className="mb-8 text-center text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">Frequently asked questions</h2><div data-reveal><FAQ items={faqs}/></div></div></section>

      <section className="bg-[#ED801D] py-16 text-white"><div className="container-site flex flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left"><div><p className="text-sm font-bold text-white/75">READY WHEN YOU ARE</p><h2 data-heading className="mt-2 text-3xl font-bold leading-tight md:text-4xl">Ready to Customize Beyond Limits?</h2></div><div data-reveal className="w-full shrink-0 sm:w-auto"><a className="btn btn-light group w-full sm:w-auto" href="https://apps.shopify.com/" target="_blank" rel="noreferrer">Install VARIONZA Today <ChevronRight size={17} className="ml-1 transition-transform duration-300 group-hover:translate-x-1"/></a></div></div></section>
    </ScrollMotion>
  );
}
