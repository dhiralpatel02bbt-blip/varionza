import { Scale } from "lucide-react";
import { slug } from "@/lib/slug";
import LegalClause from "./LegalClause";
import OnThisPage from "./OnThisPage";
import ReadingProgress from "./ReadingProgress";

const notice = "Legal review required: publish only after approval by qualified counsel.";

/** Legal text. With `animated` it gains numbered clauses, a reading progress bar and a side menu. */
export default function LegalSections({ sections, animated = false }: { sections: string[][]; animated?: boolean }) {
  if (!animated) {
    return <section className="section"><div className="container-site max-w-4xl"><p className="mb-10 rounded-lg bg-[#FFF7F0] px-4 py-3 text-sm text-[#8A4B18]">{notice}</p><div className="space-y-10">{sections.map(([title, text]) => <section key={title}><h2 className="text-2xl font-bold">{title}</h2><p className="mt-4 leading-8 text-[#666]">{text}</p></section>)}</div></div></section>;
  }

  return (
    <div className="relative">
      <ReadingProgress/>
      <div className="section container-site max-w-5xl">
        <p className="hero-in mb-10 flex items-start gap-3 rounded-lg bg-[#FFF7F0] px-4 py-3 text-sm leading-6 text-[#8A4B18] sm:mb-14" style={{ animationDelay: "500ms" }}><Scale size={18} aria-hidden="true" className="notice-icon mt-[3px] shrink-0 text-[#B65D12]"/>{notice}</p>
        <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="hidden lg:block print:hidden"><OnThisPage sections={sections.map(([title]) => ({ id: slug(title), title }))}/></aside>
          <div>{sections.map(([title, text], i) => <LegalClause key={title} id={slug(title)} number={i + 1} title={title} text={text} last={i === sections.length - 1}/>)}</div>
        </div>
      </div>
    </div>
  );
}
