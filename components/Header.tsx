"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";

const features = [
  ["All Features", "/features"], ["Product Options", "/features#basic"], ["Advanced Customization", "/features#advanced"],
  ["Pricing Add-ons", "/features#pricing"], ["Visual Swatches", "/features#visual"],
];
const resources = [
  ["Documentation", "/documentation"], ["Getting Started", "/getting-started"], ["Help Center", "/support"],
  ["FAQs", "/faqs"], ["Feature Request", "/feature-request"], ["Support Center", "/support"],
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const active = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8E8E8] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-5 lg:px-8">
        <Logo />
        <nav ref={navRef} className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          <Link className={`nav-link ${active("/") ? "active" : ""}`} href="/">Home</Link>
          <Dropdown label="Features" items={features} open={open === "features"} toggle={() => setOpen(open === "features" ? null : "features")} />
          <Link className={`nav-link ${active("/pricing") ? "active" : ""}`} href="/pricing">Pricing</Link>
          <Link className={`nav-link ${active("/integrations") ? "active" : ""}`} href="/integrations">Integrations</Link>
          <Dropdown label="Resources" items={resources} open={open === "resources"} toggle={() => setOpen(open === "resources" ? null : "resources")} />
          <Link className={`nav-link ${active("/about") ? "active" : ""}`} href="/about">About Us</Link>
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <Link className="nav-link" href="/contact">Contact</Link>
          <a className="btn btn-primary" href="https://apps.shopify.com/" target="_blank" rel="noreferrer">Install App</a>
        </div>
        <button
          type="button"
          className="icon-btn grid place-items-center lg:hidden"
          onClick={() => {
            setOpen(null);
            if (mobile) {
              setMobile(false);
            } else {
              setMobile(true);
            }
          }}
          aria-label={mobile ? "Close navigation" : "Open navigation"}
          aria-expanded={mobile}
          aria-controls="mobile-navigation"
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
      {mobile && (
        <div id="mobile-navigation" data-lenis-prevent className="menu-in max-h-[calc(100dvh-77px)] overflow-y-auto overscroll-contain border-t border-[#E8E8E8] bg-white px-5 py-5 lg:hidden">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-1">
            {[["Home", "/"], ["Features", "/features"], ["Pricing", "/pricing"], ["Integrations", "/integrations"], ["How It Works", "/how-it-works"], ["Resources", "/documentation"], ["About Us", "/about"], ["Contact", "/contact"]].map(([label, href]) =>
              <Link key={href} href={href} onClick={() => setMobile(false)} className="rounded-lg px-3 py-3 text-sm font-semibold hover:bg-[#FAFAFA]">{label}</Link>
            )}
            <a className="btn btn-primary mt-3 justify-center" href="https://apps.shopify.com/" target="_blank" rel="noreferrer">Install App</a>
          </div>
        </div>
      )}
    </header>
  );
}

function Dropdown({ label, items, open, toggle }: { label: string; items: string[][]; open: boolean; toggle: () => void }) {
  return (
    <div className="relative">
      <button onClick={toggle} className="nav-link flex items-center gap-1" aria-expanded={open}>
        {label}<ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="menu-in absolute left-1/2 top-12 w-56 -translate-x-1/2 rounded-xl border border-[#E8E8E8] bg-white p-2 shadow-xl">
          {items.map(([name, href]) => <Link key={name} href={href} className="block rounded-lg px-3 py-2.5 text-sm hover:bg-[#FFF7F0]">{name}</Link>)}
        </div>
      )}
    </div>
  );
}
