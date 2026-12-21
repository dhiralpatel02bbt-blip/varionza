import InfoPage from "@/components/InfoPage";
import OptionBurst from "@/components/OptionBurst";
export default function About(){return <InfoPage animated visual={<OptionBurst/>} eyebrow="About Us" title="Making Product Customization Easier." description="VARIONZA exists to help Shopify merchants offer clearer, more flexible product choices." sections={[
{title:"Our Story",text:"VARIONZA is a Shopify product customization app focused on one practical need: helping merchants move beyond the limits of standard variant structures."},
{title:"Our Mission",text:"Make product personalization easier for merchants and easier for customers to understand."},
{title:"Our Vision",text:"Create a flexible customization experience that fits the product, the store, and the shopper."},
{title:"Why We Built VARIONZA",text:"Custom products often require option types and pricing behavior that do not fit neatly inside standard Shopify variants."},
{title:"Core Values",text:"Our product direction is guided by clarity, reliability, merchant-focused design, accessibility, and honest communication.",items:["Useful before decorative","Clear about availability","Accessible and responsive","Built for practical workflows"]},
{title:"Our Commitment",text:"We aim to make setup understandable and to avoid unsupported claims about integrations or capabilities."}
]}/>}
