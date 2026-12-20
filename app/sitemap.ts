import type { MetadataRoute } from "next";
import { business } from "@/config/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: business.siteUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${business.siteUrl}/menu`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  ];
}
