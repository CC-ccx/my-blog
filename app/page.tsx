import Link from "next/link";

import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/site.config";

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold">{siteConfig.name}</h1>
        <p className="text-zinc-600">{siteConfig.description}</p>
        <div className="flex gap-4 text-sm">
          <a className="text-blue-600" href={siteConfig.social.github}>
            GitHub
          </a>
          <a className="text-blue-600" href={siteConfig.social.x}>
            X
          </a>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">最新文章</h2>
          <Link href="/blog" className="text-sm text-blue-600">
            查看全部
          </Link>
        </div>
        <div className="space-y-4">
          {posts.length === 0 ? (
            <p className="text-zinc-500">暂无文章。</p>
          ) : (
            posts.map((post) => (
              <article key={post.slug} className="space-y-1">
                <Link href={`/blog/${post.slug}`} className="text-lg font-medium">
                  {post.frontmatter.title}
                </Link>
                <p className="text-sm text-zinc-500">
                  {post.frontmatter.date}
                </p>
                {post.frontmatter.description ? (
                  <p className="text-sm text-zinc-600">
                    {post.frontmatter.description}
                  </p>
                ) : null}
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
