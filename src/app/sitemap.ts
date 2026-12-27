import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/articles";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles();
  return [
    {
      url: "https://austinmirando.com",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://austinmirando.com/writing",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...articles.map((article) => ({
      url: `https://austinmirando.com/writing/${article.slug}`,
      ...(article.date.length === 10 ? { lastModified: new Date(`${article.date}T00:00:00Z`) } : {}),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
