import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/activity",
        "/profile",
        "/complete-profile",
        "/maths",
      ],
    },
    sitemap: "https://www.2212.co.in/sitemap.xml",
  };
}