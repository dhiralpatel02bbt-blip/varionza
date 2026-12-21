import FeatureRequestForm from "@/components/FeatureRequestForm";
import PageHero from "@/components/PageHero";
import type { FormField } from "@/components/SubmissionForm";

const fields: FormField[] = [
  { name: "name", label: "Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "storeUrl", label: "Shopify Store URL", type: "url" },
  { name: "featureTitle", label: "Feature Title", required: true },
  { name: "category", label: "Feature Category", required: true, options: ["Product Options", "Pricing", "Storefront", "Integrations", "Admin", "Other"] },
  { name: "description", label: "Feature Description", textarea: true, required: true },
  { name: "problem", label: "Problem This Feature Solves", textarea: true },
  { name: "benefit", label: "Expected Benefit", textarea: true },
];

export default function FeatureRequest() {
  return (
    <>
      <PageHero animated eyebrow="Feature Request" title="Help Shape What Comes Next." description="Suggest a feature and explain the problem it would solve."/>
      <section className="section"><div className="container-site max-w-6xl"><FeatureRequestForm fields={fields}/></div></section>
    </>
  );
}
