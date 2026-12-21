"use client";

import type { CSSProperties } from "react";
import { useSeen } from "@/lib/useSeen";

/**
 * Numbered clause that animates the first time it is visible (.clause-* in globals.css).
 * Only opacity is animated, never visibility, so find-in-page can still reach clauses further down; print skips it all.
 */
export default function LegalClause({ id, number, title, text, last }: { id: string; number: number; title: string; text: string; last: boolean }) {
  const [ref, seen] = useSeen<HTMLElement>();
  return (
    <section ref={ref} id={id} data-seen={seen || undefined} style={{ "--order": (number - 1) % 3 } as CSSProperties} className={`clause relative grid scroll-mt-28 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 sm:gap-x-6 ${last ? "" : "pb-9 sm:pb-12"}`}>
      {!last && <span aria-hidden="true" className="clause-line absolute bottom-0 left-[19px] top-10 hidden w-0.5 origin-top bg-[#FECFA5] sm:block" />}
      <span aria-hidden="true" className="clause-number grid h-8 w-8 place-items-center rounded-full bg-[#FFF1E5] text-sm font-bold text-[#B65D12] sm:h-10 sm:w-10">{number}</span>
      <h2 className="clause-text min-w-0 wrap-anywhere text-xl font-bold leading-snug sm:text-2xl">{title}</h2>
      <p className="clause-text clause-body mt-3 max-w-2xl leading-7 text-[#666] max-sm:col-span-2 sm:col-start-2 sm:leading-8">{text}</p>
    </section>
  );
}
