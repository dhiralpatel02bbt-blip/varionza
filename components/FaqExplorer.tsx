"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import FAQ from "./FAQ";

export type FaqEntry = { category: string; question: string; answer: string };

const glide = { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" };

/** Searchable FAQ list. On every change the dark pill slides to the chosen category and the questions that stay glide to their new place. */
export default function FaqExplorer({ entries }: { entries: FaqEntry[] }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const before = useRef<{ pill?: DOMRect; rows: Map<string, number> } | null>(null);

  const query = search.trim();
  const categories = ["All", ...new Set(entries.map((entry) => entry.category))];
  const matches = (text: string) => text.toLowerCase().includes(query.toLowerCase());
  const items = entries.filter((entry) => (category === "All" || entry.category === category) && (matches(entry.question) || matches(entry.answer)));

  /** Notes where everything is, then applies the change; the layout effect below animates the difference. */
  const change = (nextCategory: string, nextSearch: string) => {
    const container = root.current;
    if (container && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      before.current = {
        pill: container.querySelector("[data-pill]")?.getBoundingClientRect(),
        rows: new Map(Array.from(container.querySelectorAll<HTMLElement>("[data-row]"), (row) => [row.dataset.row!, row.getBoundingClientRect().top])),
      };
    }
    setCategory(nextCategory);
    setSearch(nextSearch);
  };

  useLayoutEffect(() => {
    const container = root.current, from = before.current;
    before.current = null;
    if (!container || !from) return;

    const pill = container.querySelector<HTMLElement>("[data-pill]");
    if (pill && from.pill) {
      const to = pill.getBoundingClientRect();
      const x = from.pill.left - to.left, y = from.pill.top - to.top;
      if (x || y) pill.animate([{ transform: `translate(${x}px, ${y}px)`, width: `${from.pill.width}px` }, { transform: "none", width: `${to.width}px` }], glide);
    }
    container.querySelectorAll<HTMLElement>("[data-row]").forEach((row) => {
      const top = from.rows.get(row.dataset.row!);
      const moved = top === undefined ? 0 : top - row.getBoundingClientRect().top;
      if (moved) row.animate([{ transform: `translateY(${moved}px)` }, { transform: "none" }], glide);
    });
  }, [category, search]);

  // On touch screens the categories are one swipeable row (.chip-row), so bring the chosen one to the middle.
  useEffect(() => {
    const pill = root.current?.querySelector("[data-pill]"), row = pill?.closest(".chip-row");
    if (!pill || !row || row.scrollWidth <= row.clientWidth) return;
    const chip = pill.parentElement!.getBoundingClientRect(), view = row.getBoundingClientRect();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: chip.left + chip.width / 2 - view.left - view.width / 2, behavior: calm ? "instant" : "smooth" });
  }, [category]);

  return (
    <div ref={root}>
      <div className="hero-in" style={{ animationDelay: "550ms" }}>
        <label htmlFor="faq-search" className="sr-only">Search frequently asked questions</label>
        <div className="group relative">
          <Search size={20} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#777] transition duration-300 group-focus-within:scale-110 group-focus-within:text-[#ED801D] sm:left-5" />
          <input id="faq-search" type="search" autoComplete="off" value={search} onChange={(event) => change(category, event.target.value)} placeholder="Search frequently asked questions" className="w-full text-ellipsis rounded-xl border border-[#E8E8E8] bg-white py-4 pr-4 pl-12 outline-none transition-[border-color,box-shadow] duration-300 focus:border-[#ED801D] focus:shadow-[0_16px_36px_-18px_rgba(237,128,29,.6)] sm:pl-14" />
        </div>
      </div>
      <div role="group" aria-label="Filter by category" className="chip-row isolate mt-6 flex flex-wrap items-start gap-2">
        {categories.map((name, i) => (
          <span key={name} className="hero-in relative max-w-full" style={{ animationDelay: `${650 + i * 45}ms` }}>
            {category === name && <span data-pill aria-hidden="true" className="absolute inset-y-0 left-0 -z-10 w-full rounded-full bg-[#111]" />}
            <button type="button" aria-pressed={category === name} onClick={() => change(name, search)} className={`btn-fx min-h-11 max-w-full wrap-anywhere rounded-full border px-4 py-2 text-xs font-bold ${category === name ? "border-transparent text-white" : "border-[#E8E8E8]"}`}>{name}</button>
          </span>
        ))}
      </div>
      <p role="status" className="hero-in mt-6 text-sm text-[#666]" style={{ animationDelay: "900ms" }}><span key={items.length} className="value-tick">{items.length}</span> {items.length === 1 ? "answer" : "answers"}{category !== "All" && ` in ${category}`}</p>
      <div className="mt-3">
        {items.length > 0 ? <FAQ animated items={items} query={query} /> : (
          <div className="menu-in rounded-2xl border border-[#E8E8E8] bg-[#FFF9F4] px-5 py-8 text-center">
            <p className="font-bold wrap-anywhere">No answers match “{query}”{category !== "All" && ` in ${category}`}.</p>
            <p className="mt-2 text-sm leading-6 text-[#666]">Try a different word, or ask our support team.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button type="button" className="btn btn-primary" onClick={() => change("All", "")}>Show all questions</button>
              <Link href="/support" className="btn btn-outline">Contact support</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
