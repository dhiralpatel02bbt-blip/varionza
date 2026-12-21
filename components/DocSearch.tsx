"use client";

import { FileText, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Highlight from "./Highlight";

const hint = "Search documentation...";

/** Documentation search. Until it is used, the placeholder types out a few example searches once, then rests. */
export default function DocSearch({ articles, examples }: { articles: string[]; examples: string[] }) {
  const [value, setValue] = useState("");
  const [placeholder, setPlaceholder] = useState(hint);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const query = value.trim();
  const results = query ? articles.filter((article) => article.toLowerCase().includes(query.toLowerCase())) : [];

  const stopTyping = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setPlaceholder(hint);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const queue: ReturnType<typeof setTimeout>[] = [];
    let time = 1800;
    for (const example of examples) {
      for (let length = 1; length <= example.length; length++) {
        queue.push(setTimeout(() => setPlaceholder(example.slice(0, length)), time + length * 55));
      }
      time += example.length * 55 + 1500;
    }
    queue.push(setTimeout(() => setPlaceholder(hint), time));
    timers.current = queue;
    return () => queue.forEach(clearTimeout);
  }, [examples]);

  return (
    <div className="hero-in mx-auto max-w-2xl" style={{ animationDelay: "550ms" }}>
      <label htmlFor="docs-search" className="sr-only">Search documentation</label>
      <div className="group relative">
        <Search size={20} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#777] transition duration-300 group-focus-within:scale-110 group-focus-within:text-[#ED801D] sm:left-5" />
        <input id="docs-search" type="search" autoComplete="off" value={value} onFocus={stopTyping} onChange={(event) => setValue(event.target.value)} placeholder={placeholder} className="w-full text-ellipsis rounded-xl border border-[#E8E8E8] bg-white py-4 pr-4 pl-12 shadow-sm outline-none transition-[border-color,box-shadow] duration-300 focus:border-[#ED801D] focus:shadow-[0_16px_36px_-18px_rgba(237,128,29,.6)] sm:pl-14" />
      </div>
      <p role="status" className="sr-only">{query && `${results.length} ${results.length === 1 ? "article" : "articles"} found`}</p>
      <div inert={!query} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${query ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <div className="mt-3 rounded-xl border border-[#E8E8E8] bg-white p-2">
            {results.length ? <ul>{results.map((article, i) => <li key={article} className="menu-in flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm" style={{ animationDelay: `${i * 45}ms` }}><FileText size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-[#ED801D]" /><span><Highlight text={article} query={query} /></span></li>)}</ul>
              : <p className="menu-in px-3 py-2.5 text-sm text-[#666]">No matching articles found.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
