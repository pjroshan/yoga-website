import { conditions } from "@/lib/data/conditions";
import { services } from "@/lib/data/services";
import { siteConfig } from "@/lib/data/site";
import { getPostSlugs } from "@/lib/mdx";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/conditions",
    "/schedule",
    "/blog",
    "/gallery",
    "/testimonials",
    "/faq",
    "/contact",
    "/book",
    "/privacy",
    "/terms",
  ];

  const now = new Date();

  return [
    ...staticRoutes.map((path) => ({
      url: `${siteConfig.url}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...services.map((service) => ({
      url: `${siteConfig.url}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...conditions.map((condition) => ({
      url: `${siteConfig.url}/conditions/${condition.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...getPostSlugs().map((slug) => ({
      url: `${siteConfig.url}/blog/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
