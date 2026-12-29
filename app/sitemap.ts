import type { MetadataRoute } from "next";

const siteUrl = "https://maxxweb.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/demos/restaurant`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/demos/business`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/demos/portfolio`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
