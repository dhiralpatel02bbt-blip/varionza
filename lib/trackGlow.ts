import type { PointerEvent } from "react";

/** Feeds the cursor position to a card's soft glow (.plan-card and .doc-card in globals.css). */
export function trackGlow(event: PointerEvent<HTMLElement>) {
  const { left, top } = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--glow-x", `${event.clientX - left}px`);
  event.currentTarget.style.setProperty("--glow-y", `${event.clientY - top}px`);
}
