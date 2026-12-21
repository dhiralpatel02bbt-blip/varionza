import { Fragment } from "react";

export default function PageHero({ eyebrow, title, description, animated = false }: { eyebrow?: string; title: string; description: string; animated?: boolean }) {
  const words = title.split(" ");
  const enter = animated ? "hero-in" : "";
  return (
    <section className="hero-grid border-b border-[#E8E8E8] py-12 sm:py-16 md:py-20 [@media(max-height:500px)]:py-10">
      <div className="container-site text-center">
        {eyebrow && <p className={`${enter} mb-4 text-sm font-bold uppercase tracking-[0.16em] text-[#ED801D]`}>{eyebrow}</p>}
        <h1 className="mx-auto max-w-4xl text-balance wrap-anywhere text-[clamp(1.75rem,1rem+5.2vw,3.75rem)] font-bold leading-[1.12] tracking-tight [@media(max-height:500px)]:text-4xl">
          {animated ? words.map((word, i) => <Fragment key={i}><span className="hero-word" style={{ animationDelay: `${80 + i * 80}ms` }}>{word}</span>{" "}</Fragment>) : title}
        </h1>
        <p className={`${enter} mx-auto mt-6 max-w-2xl text-pretty text-base leading-7 sm:leading-8 text-[#666] md:text-lg`} style={animated ? { animationDelay: `${200 + words.length * 80}ms` } : undefined}>{description}</p>
      </div>
    </section>
  );
}
