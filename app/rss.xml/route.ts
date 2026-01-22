import { siteConfig } from "@/site.config";
import { getAllPosts } from "@/lib/posts";
import RSS from "rss";

export const GET = async () => {
  const feed = new RSS({
    title: siteConfig.name,
    description: siteConfig.description,
    site_url: siteConfig.url,
    feed_url: `${siteConfig.url}/rss.xml`,
  });

  const posts = getAllPosts();
  posts.forEach((post) => {
    feed.item({
      title: post.frontmatter.title,
      url: `${siteConfig.url}/blog/${post.slug}`,
      date: post.frontmatter.date,
      description: post.frontmatter.description ?? "",
    });
  });

  return new Response(feed.xml({ indent: true }), {
    headers: { "Content-Type": "application/xml" },
  });
};
