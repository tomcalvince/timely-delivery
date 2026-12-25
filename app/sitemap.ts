import type { MetadataRoute } from "next";
import { getServiceSlugs } from "@/lib/content";

const base = "https://timelydelivery.africa";

const staticPaths = [
  "",
  "about",
  "services",
  "industries",
  "kenya",
  "uganda",
  "resources",
  "faq",
  "quote",
  "contact",
  "track",
  "login",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = staticPaths.map((path) => ({
    url: path ? `${base}/${path}` : base,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const services = getServiceSlugs().map((slug) => ({
    url: `${base}/services/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...pages, ...services];
}