import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/#about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/#skills`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/#projects`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/#contact`, changeFrequency: "monthly", priority: 0.7 },
  ];
}
