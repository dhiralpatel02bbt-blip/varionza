import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { slug } from "@/lib/slug";
import OnThisPage from "./OnThisPage";
import PageHero from "./PageHero";
import ScrollMotion from "./ScrollMotion";


export default function InfoPage({ eyebrow, title, description, sections, cta = true, animated = false, visual }: {
  eyebrow?: string; title: string; description: string;
  sections: { title: string; text: string; items?: string[] }[];
  cta?: boolean;
  /** Adds entrance and scroll motion, and marks the current section in the side menu. */
  animated?: boolean;
  /** Shown between the hero and the sections. */
  visual?: ReactNode;
}) {
  const Motion = animated ? ScrollMotion : Fragment;
  return (
    <Motion>
      <PageHero animated={animated} eyebrow={eyebrow} title={title} description={description}/>
      {visual}
      <section className="section"><div className="container-site max-w-5xl">
        <div className="grid gap-12 lg:grid-cols-[220px_1fr]">
          <aside className="hidden lg:block">{animated ? <OnThisPage sections={sections.map(s => ({ id: slug(s.title), title: s.title }))}/> : <div className="sticky top-28 border-l border-[#E8E8E8] pl-5 text-sm text-[#666]"><p className="font-bold text-black">On this page</p>{sections.map(s => <a key={s.title} href={`#${slug(s.title)}`} className="mt-4 block hover:text-[#ED801D]">{s.title}</a>)}</div>}</aside>
          <div className="min-w-0 space-y-10 sm:space-y-14">{sections.map(s => <section id={slug(s.title)} key={s.title} className="scroll-mt-28"><h2 data-heading className="wrap-anywhere text-2xl font-bold md:text-3xl">{s.title}</h2><p data-reveal className="mt-3 leading-7 text-[#666] sm:mt-4 sm:leading-8">{s.text}</p>{s.items && <ul data-stagger className={`mt-5 grid gap-3 ${s.items.length % 3 === 0 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>{s.items.map(item => <li key={item} className={`border-l-2 border-[#ED801D] pl-4 text-sm leading-6 text-[#555] ${animated ? "rounded-r-lg py-2 transition-[background-color,padding] duration-300 hover:bg-[#FFF1E5] hover:pl-6" : ""}`}>{item}</li>)}</ul>}</section>)}</div>
        </div>
      </div></section>
      {cta && <section className="bg-[#111] py-12 text-white sm:py-14"><div className="container-site flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><p className="text-sm font-bold text-[#FECFA5]">NEXT STEP</p><h2 data-heading className="mt-2 text-2xl font-bold sm:text-3xl">Start building a better product experience.</h2></div><div data-reveal className="w-full shrink-0 sm:w-auto"><Link href="/contact" className="btn btn-primary w-full sm:w-auto">Talk to VARIONZA</Link></div></div></section>}
    </Motion>
  );
}
