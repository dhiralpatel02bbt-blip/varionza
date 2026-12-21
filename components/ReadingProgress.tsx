"use client";

import { useEffect, useRef } from "react";

/** Thin bar under the header showing how much of its parent section has been read. */
export default function ReadingProgress() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = track.current?.firstElementChild as HTMLElement | null;
    const section = track.current?.parentElement;
    if (!bar || !section) return;

    const header = 77;
    const update = () => {
      const { top, height } = section.getBoundingClientRect();
      const distance = height - (window.innerHeight - header);
      // Nothing to track when the whole section fits on screen.
      const progress = distance > 0 ? Math.min(1, Math.max(0, (header - top) / distance)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };
    update();
    const resize = new ResizeObserver(update);
    resize.observe(section);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={track} aria-hidden="true" className="pointer-events-none sticky top-[77px] z-40 h-[3px] print:hidden">
      <div className="h-full origin-left bg-[#ED801D]" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}
