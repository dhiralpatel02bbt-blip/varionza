import ContactSection from "@/components/ContactSection";
import FAQ from "@/components/FAQ";
import PageHero from "@/components/PageHero";
import ScrollMotion from "@/components/ScrollMotion";
import type { FormField } from "@/components/SubmissionForm";

const fields: FormField[] = [
  { name: "name", label: "Full Name", required: true },
  { name: "email", label: "Email Address", type: "email", required: true },
  { name: "subject", label: "Subject", required: true },
  { name: "inquiryType", label: "Inquiry Type", options: ["General Inquiry", "Technical Support", "Billing Question", "Partnership", "Other"], required: true },
  { name: "storeUrl", label: "Store URL (Optional)", type: "url" },
  { name: "message", label: "Message", textarea: true, required: true },
];

const faqs = [
  { question: "How quickly will I receive a response?", answer: "Response timing depends on the inquiry and support availability." },
  { question: "What should I include in a technical request?", answer: "Include your store URL, the affected product, theme details, and steps to reproduce the issue." },
];

export default function Contact() {
  return (
    <>
      <PageHero animated eyebrow="Contact" title="Let&apos;s Talk About Your Store." description="Ask a question, request support, or discuss a business inquiry."/>
      <ScrollMotion>
        <section className="section"><ContactSection fields={fields}/></section>
        <section className="section bg-[#FAFAFA]"><div className="container-site max-w-4xl">
          <h2 data-heading className="mb-8 text-2xl font-bold sm:text-3xl">Contact FAQs</h2>
          <div data-reveal><FAQ items={faqs}/></div>
        </div></section>
      </ScrollMotion>
    </>
  );
}
