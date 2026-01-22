import { notFound } from "next/navigation";

import { CommentSection } from "@/components/CommentSection";
import { MdxContent } from "@/lib/mdx";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

type Props = {
  params: { slug: string };
};

export const generateStaticParams = () =>
  getAllPosts().map((post) => ({ slug: post.slug }));

export const generateMetadata = ({ params }: Props) => {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return {};
  }
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
  };
};

export default function BlogDetailPage({ params }: Props) {
  const post = getPostBySlug(params.slug);

  if (!post || post.frontmatter.draft) {
    notFound();
  }

  return (
    <article className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">{post.frontmatter.title}</h1>
        <p className="text-sm text-zinc-500">{post.frontmatter.date}</p>
        {post.frontmatter.description ? (
          <p className="text-zinc-600">{post.frontmatter.description}</p>
        ) : null}
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_220px]">
        <div className="mdx-content">
          <MdxContent source={post.content} />
        </div>
        {post.toc.length > 0 ? (
          <aside className="space-y-3 text-sm text-zinc-600">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              目录
            </h2>
            <ul className="space-y-2">
              {post.toc.map((item) => (
                <li
                  key={item.id}
                  className={item.level === 3 ? "ml-3" : ""}
                >
                  <a href={`#${item.id}`} className="hover:text-zinc-900">
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
      </div>

      <CommentSection slug={post.slug} />
    </article>
  );
}
