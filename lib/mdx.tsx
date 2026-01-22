import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import type { ComponentType } from "react";

const components: Record<string, ComponentType<any>> = {
  a: ({ children, ...props }) => (
    <a className="text-blue-600 underline" {...props}>
      {children}
    </a>
  ),
  pre: ({ children }) => (
    <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-4 text-zinc-100">
      {children}
    </pre>
  ),
  code: ({ children, ...props }) => (
    <code className="rounded bg-zinc-100 px-1 py-0.5 text-sm" {...props}>
      {children}
    </code>
  ),
};

export const MdxContent = ({ source }: { source: string }) => {
  return (
    <MDXRemote
      source={source}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [rehypeSlug, rehypeAutolinkHeadings, rehypeHighlight],
        },
      }}
      components={components}
    />
  );
};
