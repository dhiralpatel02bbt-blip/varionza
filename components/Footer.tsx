"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const subscribe = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.includes("@")) {
      setMessage("Enter a valid email address.");
      return;
    }
    try {
      const response = await fetch("/api/submissions", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({type:"newsletter",email}) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Subscription failed.");
      setMessage("Thank you. Your subscription has been received.");
      setEmail("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Subscription failed.");
    }
  };

  return (
    <footer className="bg-[#111111] text-white">
      <div className="mx-auto max-w-[1400px] px-5 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1fr]">
          <div className="min-w-0">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">VARIONZA empowers Shopify merchants to create better product customization experiences with flexible product options and advanced features.</p>
            <form onSubmit={subscribe} className="mt-7 w-full max-w-sm min-w-0">
              <label htmlFor="newsletter" className="mb-2 block text-sm font-semibold">Product updates</label>
              <div className="flex gap-2">
                <input id="newsletter" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="min-w-0 flex-1 rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-[#ED801D]" />
                <button className="btn btn-primary" type="submit">Subscribe</button>
              </div>
              <p className="mt-2 text-xs text-white/50">By subscribing, you agree to receive VARIONZA updates.</p>
              {message && <p className="mt-2 text-xs text-[#FECFA5]">{message}</p>}
            </form>
          </div>
          <FooterColumn title="Product" links={[["Features","/features"],["Pricing","/pricing"],["Integrations","/integrations"],["How It Works","/how-it-works"]]} />
          <FooterColumn title="Resources" links={[["Documentation","/documentation"],["Getting Started","/getting-started"],["Help Center","/support"],["FAQs","/faqs"],["Feature Request","/feature-request"]]} />
          <FooterColumn title="Company" links={[["About Us","/about"],["Contact Us","/contact"],["Privacy Policy","/privacy-policy"],["Terms","/terms"]]} />
        </div>
        <div className="flex flex-col gap-4 pt-6 text-xs text-white/55 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
            <p>© 2026 VARIONZA. All rights reserved.</p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 *:py-1.5"><Link href="/refund-policy">Refund Policy</Link><Link href="/cookie-policy">Cookie Policy</Link><a href="https://apps.shopify.com/" target="_blank" rel="noreferrer">Shopify App Store</a></div>
          </div>
          <p className="flex items-center gap-2 text-sm text-white/65">
            <span aria-hidden="true" className="rounded-[3px] border border-[#ED801D] px-1 text-[11px] font-black leading-4 tracking-tighter text-[#ED801D]">BT</span>
            Built by Byte Brilliance Tech
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[][] }) {
  return <div className="min-w-0"><h3 className="mb-4 text-sm font-semibold">{title}</h3><div className="-my-1 flex flex-col gap-1">{links.map(([label, href]) => <Link key={href} href={href} className="py-1 text-sm text-white/65 transition hover:text-[#FECFA5]">{label}</Link>)}</div></div>;
}
