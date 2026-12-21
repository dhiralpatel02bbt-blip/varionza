"use client";

import { useEffect, useRef, useState } from "react";

/** Section links that mark the one being read. */
export default function OnThisPage({ sections }: { sections: { id: string; title: string }[] }) {
  const [current, setCurrent] = useState(sections[0]?.id);
  const clicked = useRef<string | null>(null);
  const ids = sections.map((section) => section.id).join(" ");

  useEffect(() => {
    const elements = ids.split(" ").map((id) => document.getElementById(id)).filter((element) => element !== null);
    const update = () => {
      // The section being read is the last one to have reached the spot where a clicked link lands (scroll-mt-28, plus some slack).
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const reached = elements.filter((element) => element.getBoundingClientRect().top <= 150);
      const reading = (reached.at(-1) ?? elements[0])?.id;
      // The last sections may be unable to scroll up that far. At the end of the page, trust the click, else pick the last one.
      const id = atEnd ? clicked.current ?? elements.at(-1)?.id : reading;
      if (id) setCurrent(id);
    };
    // A click counts until the visitor scrolls by hand: wheel, touch, keys, or dragging the scrollbar.
    const forget = () => { clicked.current = null; };
    const inputs = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    update();
    inputs.forEach((type) => window.addEventListener(type, forget, { passive: true }));
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      inputs.forEach((type) => window.removeEventListener(type, forget));
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);

  return (
    <nav aria-label="On this page" className="sticky top-28 border-l border-[#E8E8E8] text-sm text-[#666]">
      <p className="pl-5 font-bold text-black">On this page</p>
      {sections.map(({ id, title }) => (
        <a key={id} href={`#${id}`} onClick={() => { clicked.current = id; setCurrent(id); }} aria-current={current === id ? "location" : undefined} className={`relative mt-2 block py-1 transition-[color,padding] duration-300 hover:text-[#ED801D] ${current === id ? "pl-6 font-semibold text-[#B65D12]" : "pl-5"}`}>
          <span aria-hidden="true" className={`absolute inset-y-0 -left-px w-0.5 rounded-full bg-[#ED801D] transition-transform duration-300 ${current === id ? "scale-y-100" : "scale-y-0"}`} />
          {title}
        </a>
      ))}
    </nav>
  );
}
