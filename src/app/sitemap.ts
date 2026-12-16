import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.2212.co.in";
  const paths = [
    "",
    "/about",
    "/contact",
    "/practice",
    "/privacy-policy",
    "/terms-and-conditions",
  ];
  return paths.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));
}