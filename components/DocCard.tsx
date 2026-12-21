"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { trackGlow } from "@/lib/trackGlow";
import { useSeen } from "@/lib/useSeen";

export type IconMotion = "lift" | "drop" | "slide" | "turn" | "pop";

/** Documentation topic. Rises in when first visible; on hover its icon acts out the topic. The whole card is the link.
 *  Phones get a compact row (icon, text, arrow), tablets a card, and desktop a narrow card with the icon on top. */
export default function DocCard({ title, text, href, icon, motion, order }: { title: string; text: string; href: string; icon: ReactNode; motion: IconMotion; order: number }) {
  const [ref, seen] = useSeen<HTMLElement>();
  return (
    <article ref={ref} data-seen={seen || undefined} onPointerMove={trackGlow} style={{ "--order": order } as CSSProperties} className="doc-card group rounded-2xl border border-[#E8E8E8] p-4 max-sm:grid max-sm:grid-cols-[auto_1fr_auto] max-sm:items-center max-sm:gap-x-4 max-[339px]:gap-x-3 max-[339px]:p-3 sm:flex sm:flex-col sm:p-6 lg:max-xl:p-4">
      <div className="max-sm:contents sm:flex sm:items-center sm:gap-3 lg:flex-col lg:items-start lg:gap-4">
        <span data-motion={motion} className="doc-icon max-sm:row-span-2 grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#FFF1E5] text-[#ED801D]">{icon}</span>
        <h2 className="font-bold leading-snug">{title}</h2>
      </div>
      <p className="text-sm leading-6 text-[#666] max-sm:col-start-2 max-sm:mt-1 sm:mt-3 sm:mb-4">{text}</p>
      <Link href={href} className="py-1 text-sm max-sm:col-start-3 max-sm:row-span-2 max-sm:row-start-1 sm:mt-auto font-bold text-[#B65D12] after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-[#ED801D]">
        <span className="max-sm:sr-only">View guides </span><span className="sr-only">for {title}</span><span aria-hidden="true" className="inline-block max-[339px]:hidden transition-transform duration-300 group-hover:translate-x-1">→</span>
      </Link>
    </article>
  );
}
