import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes=["","features","pricing","integrations","how-it-works","about","contact","documentation","faqs","getting-started","feature-request","support","privacy-policy","terms","refund-policy","cookie-policy","blog","customer-stories","changelog","roadmap"];
  return routes.map(route=>({url:`https://varionza.example/${route}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:route?0.7:1}));
}
