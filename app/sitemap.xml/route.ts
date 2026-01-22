import { siteConfig } from "@/site.config";
import { getAllPosts } from "@/lib/posts";

const buildUrl = (path: string) => `${siteConfig.url}${path}`;

export const GET = async () => {
  const posts = getAllPosts();
  const urls = [
    buildUrl("/"),
    buildUrl("/blog"),
    buildUrl("/calendar"),
    ...posts.map((post) => buildUrl(`/blog/${post.slug}`)),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` +
    urls.map((url) => `<url><loc>${url}</loc></url>`).join("") +
    `</urlset>`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml" },
  });
};
