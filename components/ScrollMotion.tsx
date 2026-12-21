"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

let landed = false;

/**
 * On a fresh visit to a #section URL, hydration can beat the browser's own jump to the section. ScrollTrigger
 * would then record the top of the page and restore it after measuring, so make the jump before it starts.
 * Reloads and back/forward are skipped to keep the position the browser restores.
 */
function landOnHash() {
  if (landed) return;
  landed = true;
  const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (entry?.type !== "navigate" || new URL(entry.name).pathname !== window.location.pathname) return;
  const id = window.location.hash.slice(1);
  if (id) document.getElementById(id)?.scrollIntoView();
}

/**
 * Scroll choreography for a page, driven by data attributes so the page stays a server component:
 *   data-heading         words rise in one after another
 *   data-reveal          the element rises in ("left" / "right" slide sideways on desktop)
 *   data-stagger         direct children rise in one after another
 *   data-steps           each [data-step-line] fills in order as the section scrolls by
 * Heroes are animated in globals.css instead, so they can start before hydration.
 */
export default function ScrollMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const container = root.current;
    if (!container) return;
    landOnHash();

    const find = (selector: string) => gsap.utils.toArray<HTMLElement>(selector, container);
    // Only animate what is still to come: after a refresh mid-page, content on screen or above it stays put.
    const isBelow = (element: HTMLElement) => element.getBoundingClientRect().top > window.innerHeight;
    // No `once: true` here: a trigger that is already past kills itself while GSAP is still looping over
    // its trigger list, which throws. Without it, the default toggleActions still play only once.
    const onEnter = (trigger: HTMLElement) => ({ trigger, start: "top 85%" });

    const media = gsap.matchMedia();
    media.add(
      { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1024px)" },
      (context) => {
        const { motion, desktop } = context.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;

        find("[data-heading]").filter(isBelow).forEach((heading) => {
          const split = SplitText.create(heading, { type: "words" });
          gsap.from(split.words, {
            y: 28, autoAlpha: 0, duration: 0.7, stagger: 0.06, ease: "power3.out",
            scrollTrigger: onEnter(heading),
            onComplete: () => split.revert(),
          });
        });

        find("[data-reveal]").filter(isBelow).forEach((element) => {
          const side = desktop ? element.dataset.reveal : undefined;
          const x = side === "left" ? -70 : side === "right" ? 70 : 0;
          const timeline = gsap.timeline({ scrollTrigger: onEnter(element) });
          timeline.from(element, { x, y: x ? 0 : 40, autoAlpha: 0, duration: 0.8, ease: "power3.out", clearProps: "all" });
          const items = element.querySelectorAll("li");
          if (items.length) {
            timeline.from(items, { x: -16, autoAlpha: 0, duration: 0.45, stagger: 0.09, ease: "power2.out", clearProps: "all" }, 0.3);
          }
        });

        find("[data-stagger]").forEach((group) => {
          const items = (Array.from(group.children) as HTMLElement[]).filter(isBelow);
          if (!items.length) return;
          gsap.set(items, { y: 40, autoAlpha: 0 });
          const shown = new Set<Element>();
          ScrollTrigger.batch(items, {
            start: "top 90%",
            onEnter: (entered) => {
              const batch = entered.filter((item) => !shown.has(item));
              if (!batch.length) return;
              batch.forEach((item) => shown.add(item));
              gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.1, ease: "power3.out", clearProps: "transform,opacity,visibility" });
              const icons = batch.flatMap((item) => Array.from(item.querySelectorAll("[data-icon]")));
              if (icons.length) {
                gsap.from(icons, { scale: 0.4, rotate: -25, duration: 0.7, delay: 0.15, stagger: 0.1, ease: "back.out(2)", clearProps: "transform" });
              }
            },
          });
        });

        find("[data-steps]").forEach((steps) => {
          const lines = steps.querySelectorAll("[data-step-line]");
          if (desktop) {
            gsap.from(lines, {
              scaleX: 0, stagger: 0.5, ease: "none",
              scrollTrigger: { trigger: steps, start: "top 85%", end: "top 45%", scrub: 0.6 },
            });
          } else {
            lines.forEach((line) => {
              gsap.from(line, { scaleX: 0, ease: "none", scrollTrigger: { trigger: line, start: "top 90%", end: "top 60%", scrub: 0.6 } });
            });
          }
        });
      },
    );

    // Opening an FAQ answer moves everything below it, so trigger positions need recalculating.
    let timer: ReturnType<typeof setTimeout> | undefined;
    let height = container.offsetHeight;
    const observer = new ResizeObserver(() => {
      if (container.offsetHeight === height) return;
      height = container.offsetHeight;
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    observer.observe(container);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, { scope: root });

  return <div ref={root}>{children}</div>;
}
