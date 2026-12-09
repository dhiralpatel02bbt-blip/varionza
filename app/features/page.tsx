import { Box, CheckSquare, Image, Palette, PanelTop, SlidersHorizontal, ToggleLeft, Type, Upload } from "lucide-react";
import FeatureCard from "@/components/FeatureCard";
import PageHero from "@/components/PageHero";

export default function FeaturesPage() {
  const groups = [
    { id:"basic", title:"Basic options", items:[["Dropdown","Guide shoppers through a list of available choices.",PanelTop],["Radio Buttons","Present a small set of mutually exclusive choices.",CheckSquare],["Checkbox","Let customers select optional extras.",CheckSquare],["Switch","Use a clear binary control for add-on options.",ToggleLeft]]},
    { id:"visual", title:"Visual options", items:[["Color Swatches","Represent choices visually with color selections.",Palette],["Image Swatches","Use product or option imagery when it improves comparison.",Image]]},
    { id:"input", title:"Custom input", items:[["Text Field","Collect a short value such as a name or monogram.",Type],["Textarea","Collect longer instructions or custom details.",Type],["File Upload","Provide a place for customers to add supporting files.",Upload]]},
  ] as const;
  return <>
    <PageHero eyebrow="Features" title="Powerful Product Customization. Unlimited Possibilities." description="Explore the option types designed to make Shopify product pages more flexible."/>
    <section className="section"><div className="container-site space-y-20">{groups.map(group => <div id={group.id} key={group.id}><h2 className="text-3xl font-bold">{group.title}</h2><p className="mt-3 text-[#666]">Choose the format that matches how customers should make selections.</p><div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-4">{group.items.map(([title,desc,Icon]) => <FeatureCard key={title} icon={Icon} title={title} description={desc}/>)}</div></div>)}
      <div id="advanced"><h2 className="text-3xl font-bold">Advanced options</h2><div className="mt-8 grid gap-8 md:grid-cols-3"><FeatureCard icon={SlidersHorizontal} title="Range Slider" description="Collect numeric selections with a familiar sliding control."/><FeatureCard icon={PanelTop} title="Groups and Tabs" description="Organize longer option sets into clear sections."/><FeatureCard icon={SlidersHorizontal} title="Conditional Logic" description="Show or hide choices based on earlier selections."/></div></div>
      <div id="pricing"><h2 className="text-3xl font-bold">Flexible pricing</h2><div className="mt-8 grid gap-8 md:grid-cols-3"><FeatureCard icon={Box} title="Fixed Price Add-ons" description="Associate an additional charge with specific selections."/><FeatureCard icon={SlidersHorizontal} title="Live Price Updates" description="Keep the previewed total responsive to customer choices."/><FeatureCard icon={CheckSquare} title="Per-option Charges" description="Define pricing that follows the selected product options."/></div></div>
    </div></section>
  </>;
}
