import type { MetadataRoute } from "next";
import { siteContent } from "@/lib/content";

const BASE_URL = siteContent.brand.domain;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/our-story",
    "/milestones",
    "/causes",
    "/events",
    "/blog",
    "/gallery",
    "/volunteer",
    "/internships",
    "/contact",
    "/donate",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));

  const causeRoutes = siteContent.causes.map((c) => ({
    url: `${BASE_URL}/causes/${c.slug}`,
    lastModified: new Date(),
  }));

  const eventRoutes = siteContent.events.map((e) => ({
    url: `${BASE_URL}/events/${e.slug}`,
    lastModified: new Date(),
  }));

  const blogRoutes = siteContent.blogPosts.map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...causeRoutes, ...eventRoutes, ...blogRoutes];
}
