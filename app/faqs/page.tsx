import FaqExplorer, { type FaqEntry } from "@/components/FaqExplorer";
import PageHero from "@/components/PageHero";

const entries: FaqEntry[] = [
  { category: "General", question: "What does VARIONZA do?", answer: "VARIONZA helps Shopify merchants add flexible product customization options." },
  { category: "Installation", question: "How do I install VARIONZA?", answer: "Install it from Shopify, open the app dashboard, and follow the setup guide." },
  { category: "Product Options", question: "Can I collect custom text?", answer: "Text input option types are part of the customization feature set." },
  { category: "Pricing", question: "Is there a free plan?", answer: "Yes, the site shows the currently available Free plan." },
  { category: "Shopify Compatibility", question: "Does it support every theme?", answer: "Compatibility depends on the theme and must be tested in the store." },
  { category: "Cart Integration", question: "Do custom selections save to the cart?", answer: "Cart behavior depends on the app implementation and theme integration." },
  { category: "Troubleshooting", question: "What if an option is not visible?", answer: "Check app embed activation, product assignment, and option-set status." },
  { category: "Billing and Support", question: "Where can I get billing help?", answer: "Use the contact or support form for a billing question." },
];

export default function FAQs() {
  return (
    <>
      <PageHero animated eyebrow="FAQs" title="Answers for Shopify Merchants." description="Find clear answers about installation, product options, pricing, and support."/>
      <section className="section"><div className="container-site max-w-4xl"><FaqExplorer entries={entries}/></div></section>
    </>
  );
}
