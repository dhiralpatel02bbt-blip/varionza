"use client";

import { CircleCheck, Layers3, Palette, SlidersHorizontal, Sparkles, ToggleLeft } from "lucide-react";
import type { CSSProperties } from "react";
import { useSeen } from "@/lib/useSeen";

const options = [
  ["Dropdowns", Layers3], ["Color Swatches", Palette],
  ["Radio Buttons", CircleCheck], ["Conditional Logic", SlidersHorizontal],
  ["Checkboxes", ToggleLeft], ["Live Pricing", Sparkles],
] as const;

/** The company story as a picture: a fixed size picker shakes, bursts, and the richer option types fly out of it (.burst in globals.css). */
export default function OptionBurst() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <section aria-label="From standard variants to flexible options" className="overflow-x-clip pt-14 md:pt-20">
      <div className="container-site max-w-4xl"><div className="@container">
        <div ref={ref} data-seen={seen || undefined} className="burst grid grid-cols-2 items-center gap-3 @xl:grid-cols-[1fr_auto_1fr] @xl:gap-x-6 @xl:gap-y-5 @min-[52rem]:gap-x-16">
          <div className="burst-core relative col-span-2 mx-auto max-w-full mb-4 rounded-2xl border-2 border-dashed border-[#ED801D] bg-[#FFF9F4] p-5 text-center @xl:col-span-1 @xl:col-start-2 @xl:row-span-3 @xl:row-start-1 @xl:mb-0 @max-[52rem]:@xl:w-48 @min-[52rem]:p-7">
            <p className="text-sm font-bold">Standard variants</p>
            <p className="mt-3 flex flex-wrap justify-center gap-2">{["S", "M", "L"].map((size) => <span key={size} className="grid h-10 w-10 place-items-center rounded-lg border border-[#E8E8E8] bg-white text-sm font-bold text-[#666]">{size}</span>)}</p>
            <p className="mt-4 text-sm font-bold text-[#B65D12]">With VARIONZA, that&apos;s just the start</p>
          </div>
          <ul role="list" className="contents">
            {options.map(([name, Icon], i) => (
              <li key={name} style={{ "--i": i, "--side": i % 2 ? -1 : 1, "--row": 1 - Math.floor(i / 2) } as CSSProperties} className={`burst-option flex self-stretch min-h-14 min-w-0 items-center gap-3 rounded-xl border border-[#E8E8E8] bg-white p-3 text-sm font-bold @max-[18rem]:flex-col @max-[18rem]:justify-center @max-[18rem]:gap-1.5 @max-[18rem]:px-1 @max-[18rem]:text-xs @max-[18rem]:text-center @xl:w-full @xl:max-w-56 @xl:px-4 ${i % 2 ? "" : "@xl:justify-self-end"}`}>
                <Icon size={20} aria-hidden="true" className="shrink-0 text-[#ED801D]" /><span className="min-w-0 wrap-anywhere">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div></div>
    </section>
  );
}
