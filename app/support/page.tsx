import { CreditCard, Download, Wrench, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { IconMotion } from "@/components/DocCard";
import FAQ from "@/components/FAQ";
import PageHero from "@/components/PageHero";
import ScrollMotion from "@/components/ScrollMotion";
import Seen from "@/components/Seen";
import SubmissionForm, { type FormField } from "@/components/SubmissionForm";

const topics: [title: string, href: string, icon: LucideIcon, motion: IconMotion][] = [
  ["Installation assistance", "/documentation", Download, "drop"],
  ["Setup troubleshooting", "/getting-started", Wrench, "turn"],
  ["Billing and account FAQs", "/faqs", CreditCard, "slide"],
];

const fields: FormField[] = [
  { name: "name", label: "Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "storeUrl", label: "Store URL" },
  { name: "category", label: "Issue Category", required: true, options: ["Installation", "Product Options", "Pricing", "Theme Integration", "Cart", "Billing", "Other"] },
  { name: "priority", label: "Priority", options: ["Low", "Normal", "High", "Urgent"] },
  { name: "subject", label: "Subject", required: true },
  { name: "description", label: "Detailed Description", textarea: true, required: true },
];

const faqs = [
  { question: "What should I include in a support request?", answer: "Include the store URL, affected product, steps to reproduce the issue, and relevant theme details." },
  { question: "Can I attach screenshots?", answer: "Screenshot attachments are planned for the support form and should only be enabled when secure upload storage is implemented." },
];

export default function Support() {
  return (
    <>
      <PageHero animated eyebrow="Support Center" title="We&apos;re Here to Help." description="Search common topics or submit a support ticket."/>
      <ScrollMotion>
        <section className="section"><div className="container-site grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div className="min-w-0"><div className="lg:sticky lg:top-28">
            <Seen><h2 className="text-2xl font-bold">Technical support</h2></Seen>
            <div className="mt-5">
              {topics.map(([title, href, Icon, motion], i) => (
                <Seen key={href} order={i + 1}>
                  <Link href={href} className="topic group flex items-center gap-4 border-b border-[#E8E8E8] py-4 text-sm font-semibold transition-colors duration-300 hover:text-[#B65D12]">
                    <span data-motion={motion} className="doc-icon grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#FFF1E5] text-[#ED801D]"><Icon size={21} aria-hidden="true"/></span>
                    <span className="min-w-0 flex-1 wrap-anywhere">{title}</span>
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </Link>
                </Seen>
              ))}
            </div>
          </div></div>
          <Seen order={1} className="min-w-0 rounded-2xl border border-[#E8E8E8] p-6 max-[339px]:p-4">
            <h2 className="mb-6 text-2xl font-bold">Submit a support request</h2>
            <SubmissionForm type="support" submitLabel="Submit ticket" fields={fields}/>
          </Seen>
        </div></section>
        <section className="section bg-[#FAFAFA]"><div className="container-site max-w-4xl">
          <h2 data-heading className="mb-8 text-3xl font-bold">Support FAQs</h2>
          <div data-reveal><FAQ items={faqs}/></div>
        </div></section>
      </ScrollMotion>
    </>
  );
}
