import Link from "next/link";

import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Blog",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">博客</h1>
        <p className="text-zinc-600">按时间倒序排列的文章列表。</p>
      </div>

      <div className="space-y-6">
        {posts.length === 0 ? (
          <p className="text-zinc-500">暂无文章。</p>
        ) : (
          posts.map((post) => (
            <article key={post.slug} className="space-y-2">
              <Link href={`/blog/${post.slug}`} className="text-xl font-medium">
                {post.frontmatter.title}
              </Link>
              <p className="text-sm text-zinc-500">
                {post.frontmatter.date}
              </p>
              {post.frontmatter.description ? (
                <p className="text-zinc-600">
                  {post.frontmatter.description}
                </p>
              ) : null}
            </article>
          ))
        )}
      </div>
    </div>
  );
}
