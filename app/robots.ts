import type { MetadataRoute } from "next";
import { siteContent } from "@/lib/content";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${siteContent.brand.domain}/sitemap.xml`,
  };
}
