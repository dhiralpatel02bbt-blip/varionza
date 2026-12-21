import GuideSteps from "@/components/GuideSteps";
import PageHero from "@/components/PageHero";

const steps: [title: string, text: string][] = [
  ["Welcome", "Review the customization goals for your products."],
  ["Installation", "Install VARIONZA from the Shopify App Store."],
  ["First Option Set", "Create a reusable set and add the option types you need."],
  ["Assign Products", "Select the Shopify products that should use the set."],
  ["Enable Storefront Display", "Activate the app embed or required theme setting."],
  ["Test Customization", "Preview selections on desktop and mobile before launch."],
  ["Common Problems", "Check assignment, theme activation, and saved option status."],
];

export default function GettingStarted() {
  return (
    <>
      <PageHero animated eyebrow="Getting Started" title="Welcome to VARIONZA." description="Follow these steps to set up your first product customization experience."/>
      <section className="section"><div className="container-site max-w-6xl"><GuideSteps steps={steps}/></div></section>
    </>
  );
}
