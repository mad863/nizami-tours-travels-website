import type { MetadataRoute } from "next";
import { publishedBlogPosts } from "@/data/blog";
import { publishedRoutes } from "@/data/routes";
import { travelGuides } from "@/data/travel-guides";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/about",
    "/contact",
    "/fleet",
    "/goa-airport-taxi",
    "/goa-local-taxi",
    "/goa-sightseeing-taxi",
    "/outstation-taxi-from-goa",
    "/faq",
    "/reviews",
    "/blog"
  ];

  return [
    ...staticPages.map((path) => ({
      url: absoluteUrl(path || "/"),
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8
    })),
    ...publishedRoutes.map((route) => ({
      url: absoluteUrl(`/routes/${route.slug}`),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.85
    })),
    ...publishedBlogPosts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7
    })),
    ...travelGuides.map((guide) => ({
      url: absoluteUrl(guide.slug),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.76
    }))
  ];
}
