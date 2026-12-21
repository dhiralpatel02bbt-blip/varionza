"use client";

import type { CSSProperties, ReactNode } from "react";
import { useSeen } from "@/lib/useSeen";

/** Rises in the first time it is visible (.seen in globals.css). `order` staggers neighbours. */
export default function Seen({ children, className = "", order = 0 }: { children: ReactNode; className?: string; order?: number }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return <div ref={ref} data-seen={seen || undefined} style={{ "--order": order } as CSSProperties} className={`seen ${className}`}>{children}</div>;
}
