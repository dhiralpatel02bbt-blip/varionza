import InfoPage from "@/components/InfoPage";
import IntegrationMap from "@/components/IntegrationMap";
export default function IntegrationsPage(){return <InfoPage animated visual={<IntegrationMap/>} eyebrow="Integrations" title="Works With Your Shopify Store." description="Review the Shopify surfaces and storefront integration areas that VARIONZA is designed to support." sections={[
{title:"Shopify Integration",text:"VARIONZA is built around Shopify product and storefront workflows.",items:["Shopify product pages","Theme app embed compatibility","Storefront option presentation"]},
{title:"Theme Compatibility",text:"Theme compatibility depends on the implementation and theme structure. Test the app embed and option rendering in your current theme before launch.",items:["Responsive layouts","Theme-style consistency","Custom theme testing"]},
{title:"Product and Cart Pages",text:"Product options can be planned for product-page display and cart-page review.",items:["Product page setup","Cart page display","Preview and test workflow"]},
{title:"Third-Party Compatibility",text:"No unofficial integrations are claimed. Compatibility with other apps must be tested for each Shopify store.",items:["Test with existing apps","Document known limitations","Support store-specific troubleshooting"]}
]}/>}
