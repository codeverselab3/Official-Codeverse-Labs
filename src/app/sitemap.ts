import type { MetadataRoute } from "next";
import { env } from "@/lib/env";
import { getPublishedSlugs } from "@/lib/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ["/", "/layanan", "/portofolio", "/tentang", "/blog", "/kontak"].map((path) => ({
    url: `${env.siteUrl}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));

  const { projects, posts } = await getPublishedSlugs();

  const projectRoutes = projects.map((item) => ({
    url: `${env.siteUrl}/portofolio/${item.slug}`,
    lastModified: new Date(item.updated_at),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const postRoutes = posts.map((item) => ({
    url: `${env.siteUrl}/blog/${item.slug}`,
    lastModified: new Date(item.updated_at),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...postRoutes];
}
