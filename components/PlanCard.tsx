"use client";

import type { CSSProperties, ReactNode } from "react";
import { trackGlow } from "@/lib/trackGlow";
import { useSeen } from "@/lib/useSeen";

/**
 * Pricing card that plays its entrance the first time it is visible, whether that is at load or after scrolling.
 * On tablets the featured card spans the row, with its list beside the price.
 * The motion itself is in globals.css (.plan-card). Each tick in `items` draws itself in turn.
 */
export default function PlanCard({ order, featured = false, items, header, children }: { order: number; featured?: boolean; items: string[]; header: ReactNode; children: ReactNode }) {
  const [root, seen] = useSeen<HTMLElement>();

  return (
    <article ref={root} data-seen={seen || undefined} onPointerMove={trackGlow} style={{ "--order": order } as CSSProperties} className={`plan-card flex flex-col rounded-2xl p-6 sm:p-8 ${featured ? "plan-featured border-2 border-[#ED801D] sm:max-lg:col-span-2 sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:gap-x-8" : "border border-[#E8E8E8]"}`}>
      <div>{header}</div>
      <ul className={`mt-6 mb-6 space-y-3 text-sm sm:mt-7 ${featured ? "sm:max-lg:col-start-2 sm:max-lg:row-span-2 sm:max-lg:row-start-1 sm:max-lg:my-0 sm:max-lg:self-center" : ""}`}>
        {items.map((item, index) => (
          <li key={item} className="plan-item flex gap-3" style={{ "--item": index } as CSSProperties}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 fill-none stroke-[#ED801D] stroke-[3]" strokeLinecap="round" strokeLinejoin="round"><path pathLength={1} d="M4 12.5 10 18 20 6.5" /></svg>
            {item}
          </li>
        ))}
      </ul>
      <div className={`mt-auto ${featured ? "sm:max-lg:pt-6" : ""}`}>{children}</div>
    </article>
  );
}
