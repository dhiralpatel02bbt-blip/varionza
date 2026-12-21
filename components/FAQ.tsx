"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import Highlight from "./Highlight";
import Seen from "./Seen";

/** Accordion with one answer open at a time. With `animated`, rows rise in as they are reached; `query` marks search matches. */
export default function FAQ({ items, animated = false, query = "" }: { items: { question: string; answer: string }[]; animated?: boolean; query?: string }) {
  const [chosen, setChosen] = useState<string | null>(items[0]?.question ?? null);
  const id = useId();
  // If filtering removed the open question, open the first one left. Null means the visitor closed them all.
  const open = chosen === null || items.some((item) => item.question === chosen) ? chosen : items[0]?.question;
  return (
    <div className={animated ? "border-t border-[#E8E8E8]" : "divide-y divide-[#E8E8E8] border-y border-[#E8E8E8]"}>
      {items.map((item, index) => {
        const expanded = open === item.question;
        const panel = `${id}-${item.question.replace(/\W+/g, "-")}`;
        const row = <>
          <button type="button" className="flex w-full items-center justify-between gap-5 py-5 text-left text-base font-semibold transition-colors hover:text-[#ED801D]" onClick={() => setChosen(expanded ? null : item.question)} aria-expanded={expanded} aria-controls={panel}>
            <span className="min-w-0 wrap-anywhere"><Highlight text={item.question} query={query} /></span><ChevronDown size={18} className={`shrink-0 transition duration-300 ${expanded ? "rotate-180 text-[#ED801D]" : ""}`} />
          </button>
          <div id={panel} inert={!expanded} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
            <div className="overflow-hidden"><p className="pb-5 leading-7 text-[#666] sm:pr-10"><Highlight text={item.answer} query={query} /></p></div>
          </div>
        </>;
        // The outer element is the one FaqExplorer glides to its new place, so it must not carry the entrance itself.
        return animated
          ? <div key={item.question} data-row={item.question}><Seen order={Math.min(index, 5)} className="border-b border-[#E8E8E8]">{row}</Seen></div>
          : <div key={item.question}>{row}</div>;
      })}
    </div>
  );
}
