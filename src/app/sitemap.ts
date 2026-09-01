import { site } from "@/config/site";
import { dogs } from "@/data/dogs";
import { blogPosts } from "@/data/blog";

export default function sitemap() {
  const staticPages = [
    { url: `${site.url}`, lastModified: new Date() },
    { url: `${site.url}/sobre`, lastModified: new Date() },
    { url: `${site.url}/adocao`, lastModified: new Date() },
    { url: `${site.url}/blog`, lastModified: new Date() },
    { url: `${site.url}/contato`, lastModified: new Date() },
  ];

  const blogUrls = blogPosts.map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...blogUrls];
}
