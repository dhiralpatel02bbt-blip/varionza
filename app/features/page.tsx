import { Box, CheckSquare, Image, Palette, PanelTop, SlidersHorizontal, ToggleLeft, Type, Upload, type LucideIcon } from "lucide-react";
import FeatureDemo, { type DemoKind } from "@/components/FeatureDemo";
import PageHero from "@/components/PageHero";
import ScrollMotion from "@/components/ScrollMotion";

type Item = [title: string, description: string, icon: LucideIcon, demo: DemoKind];

const groups: { id: string; title: string; intro?: string; items: Item[] }[] = [
  { id:"basic", title:"Basic options", intro:"Choose the format that matches how customers should make selections.", items:[
    ["Dropdown","Guide shoppers through a list of available choices.",PanelTop,"dropdown"],
    ["Radio Buttons","Present a small set of mutually exclusive choices.",CheckSquare,"radio"],
    ["Checkbox","Let customers select optional extras.",CheckSquare,"checkbox"],
    ["Switch","Use a clear binary control for add-on options.",ToggleLeft,"switch"],
  ]},
  { id:"visual", title:"Visual options", intro:"Choose the format that matches how customers should make selections.", items:[
    ["Color Swatches","Represent choices visually with color selections.",Palette,"swatches"],
    ["Image Swatches","Use product or option imagery when it improves comparison.",Image,"images"],
  ]},
  { id:"input", title:"Custom input", intro:"Choose the format that matches how customers should make selections.", items:[
    ["Text Field","Collect a short value such as a name or monogram.",Type,"text"],
    ["Textarea","Collect longer instructions or custom details.",Type,"textarea"],
    ["File Upload","Provide a place for customers to add supporting files.",Upload,"upload"],
  ]},
  { id:"advanced", title:"Advanced options", items:[
    ["Range Slider","Collect numeric selections with a familiar sliding control.",SlidersHorizontal,"range"],
    ["Groups and Tabs","Organize longer option sets into clear sections.",PanelTop,"tabs"],
    ["Conditional Logic","Show or hide choices based on earlier selections.",SlidersHorizontal,"conditional"],
  ]},
  { id:"pricing", title:"Flexible pricing", items:[
    ["Fixed Price Add-ons","Associate an additional charge with specific selections.",Box,"fixed"],
    ["Live Price Updates","Keep the previewed total responsive to customer choices.",SlidersHorizontal,"live"],
    ["Per-option Charges","Define pricing that follows the selected product options.",CheckSquare,"charges"],
  ]},
];

const columns: Record<number, string> = { 2: "", 3: "lg:grid-cols-3", 4: "xl:grid-cols-4" };

export default function FeaturesPage() {
  return (
    <ScrollMotion>
      <PageHero animated eyebrow="Features" title="Powerful Product Customization. Unlimited Possibilities." description="Explore the option types designed to make Shopify product pages more flexible."/>
      <section className="section"><div className="container-site space-y-14 md:space-y-24">
        {groups.map(({ id, title, intro, items }) => (
          <div id={id} key={id} className="scroll-mt-28">
            <h2 data-heading className="text-3xl font-bold leading-tight md:text-4xl">{title}</h2>
            {intro && <p data-reveal className="mt-3 text-[#666]">{intro}</p>}
            <div data-stagger className={`mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-6 ${columns[items.length]}`}>
              {items.map(([name, description, Icon, demo], order) => (
                <FeatureDemo key={name} kind={demo} order={order} fillRow={items.length % 2 === 1 && order === items.length - 1}>
                  <h3 className="flex items-center gap-2.5 text-lg font-bold"><span data-icon className="text-[#ED801D]"><Icon size={20}/></span>{name}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#666]">{description}</p>
                </FeatureDemo>
              ))}
            </div>
          </div>
        ))}
      </div></section>
    </ScrollMotion>
  );
}
