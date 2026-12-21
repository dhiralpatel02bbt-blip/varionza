"use client";

import { LayoutTemplate, PackageOpen, ShoppingCart, Store } from "lucide-react";
import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { useSeen } from "@/lib/useSeen";

// Positions are in the units of each viewBox: `small` is 320 x 330 (hub on top), `wide` is 1000 x 320 (hub in the middle).
const nodes = [
  { label: "Product pages", href: "#product-and-cart-pages", Icon: PackageOpen, small: [75, 155], wide: [150, 70] },
  { label: "Storefront options", href: "#shopify-integration", Icon: Store, small: [245, 155], wide: [850, 70] },
  { label: "Theme app embed", href: "#theme-compatibility", Icon: LayoutTemplate, small: [75, 278], wide: [150, 250] },
  { label: "Cart page", href: "#product-and-cart-pages", Icon: ShoppingCart, small: [245, 278], wide: [850, 250] },
];

const layouts = [
  { viewBox: "0 0 320 330", className: "sm:hidden", path: (n: (typeof nodes)[number]) => `M160 50V${n.small[1]}H${n.small[0]}` },
  { viewBox: "0 0 1000 320", className: "max-sm:hidden", path: (n: (typeof nodes)[number]) => { const bend = n.wide[0] < 500 ? 330 : 670; return `M500 160C${bend} 160 ${bend} ${n.wide[1]} ${n.wide[0]} ${n.wide[1]}`; } },
];

/** VARIONZA wired to the Shopify surfaces it works with. Each surface links to the section that covers it. */
export default function IntegrationMap() {
  const [ref, seen] = useSeen<HTMLElement>();
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="border-b border-[#E8E8E8] bg-[#FAFAFA] py-8 sm:py-16 [@media(max-height:500px)]:py-8">
      <div className="container-site">
        <nav ref={ref} data-seen={seen || undefined} aria-label="Shopify surfaces" className="integration-map relative mx-auto aspect-[320/330] max-w-sm sm:aspect-[1000/320] sm:max-w-[1000px]">
          {layouts.map(({ viewBox, className, path }) => (
            <svg key={viewBox} viewBox={viewBox} aria-hidden="true" className={`absolute inset-0 h-full w-full fill-none ${className}`}>
              {nodes.map((node, i) => (
                <g key={node.label} data-active={active === node.label || undefined} style={{ "--i": i } as CSSProperties}>
                  <path pathLength={1} d={path(node)} className="map-line" />
                  <path pathLength={1} d={path(node)} className="map-pulse" />
                </g>
              ))}
            </svg>
          ))}
          <div className="absolute left-1/2 top-[15.15%] -translate-x-1/2 -translate-y-1/2 sm:top-1/2">
            <div className="map-hub relative grid h-16 w-16 place-items-center min-[360px]:h-20 min-[360px]:w-20 rounded-2xl border border-[#FECFA5] bg-white p-2 shadow-[0_16px_40px_-12px_rgba(237,128,29,.5)] sm:h-24 sm:w-24 lg:h-28 lg:w-28">
              <Image src="/images/varionza-app-logo.png" alt="VARIONZA" width={112} height={112} className="h-full w-full object-contain" />
            </div>
          </div>
          {nodes.map(({ label, href, Icon, small, wide }, i) => (
            <div key={label} className="absolute left-(--x) top-(--y) w-[44%] -translate-x-1/2 -translate-y-1/2 sm:left-(--wx) sm:top-(--wy) sm:w-[27%]" style={{ "--i": i, "--x": `${small[0] / 3.2}%`, "--y": `${small[1] / 3.3}%`, "--wx": `${wide[0] / 10}%`, "--wy": `${wide[1] / 3.2}%` } as CSSProperties}>
              <a href={href} onPointerEnter={() => setActive(label)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(label)} onBlur={() => setActive(null)} className="map-node flex flex-col items-center justify-center gap-1 rounded-xl border border-[#E8E8E8] bg-white px-2 py-2 text-center min-[360px]:py-3 text-xs font-bold sm:flex-row sm:gap-3 sm:px-3 sm:py-4 sm:text-left sm:text-sm lg:py-5 lg:text-base">
                <Icon size={22} className="shrink-0 text-[#ED801D]" />{label}
              </a>
            </div>
          ))}
        </nav>
      </div>
    </section>
  );
}
