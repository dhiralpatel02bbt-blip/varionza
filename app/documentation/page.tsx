import { CircleDollarSign, CreditCard, Download, GitBranch, Layers, LayoutTemplate, Rocket, ShoppingCart, SlidersHorizontal, Wrench, type LucideIcon } from "lucide-react";
import DocCard, { type IconMotion } from "@/components/DocCard";
import DocSearch from "@/components/DocSearch";
import PageHero from "@/components/PageHero";

const categories: [title: string, icon: LucideIcon, motion: IconMotion][] = [
  ["Getting Started", Rocket, "lift"],
  ["Installation", Download, "drop"],
  ["Option Set Management", Layers, "pop"],
  ["Product Options", SlidersHorizontal, "slide"],
  ["Pricing Configuration", CircleDollarSign, "turn"],
  ["Conditional Logic", GitBranch, "pop"],
  ["Product Page Setup", LayoutTemplate, "pop"],
  ["Cart Integration", ShoppingCart, "slide"],
  ["Troubleshooting", Wrench, "turn"],
  ["Account and Billing", CreditCard, "slide"],
];
const articles = ["Install VARIONZA", "Create your first option set", "Assign an option set to products", "Add text and file inputs", "Configure option charges", "Enable the theme app embed", "Test product and cart behavior", "Troubleshoot missing options"];
const examples = ["Install VARIONZA", "option set", "theme app embed"];

export default function Documentation() {
  return (
    <>
      <PageHero animated eyebrow="Documentation" title="How Can We Help?" description="Search setup guides and find answers for your Shopify store."/>
      <section className="section"><div className="container-site">
        <DocSearch articles={articles} examples={examples}/>
        <div className="mt-8 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
          {categories.map(([title, Icon, motion], i) => (
            <DocCard key={title} title={title} text={`Setup and troubleshooting guides for ${title.toLowerCase()}.`} href="/getting-started" icon={<Icon size={21}/>} motion={motion} order={i % 5}/>
          ))}
        </div>
      </div></section>
    </>
  );
}
