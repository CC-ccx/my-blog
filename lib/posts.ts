import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type PostFrontmatter = {
  title: string;
  date: string;
  description?: string;
  draft?: boolean;
};

export type PostListItem = {
  slug: string;
  frontmatter: PostFrontmatter;
};

export type TocItem = {
  id: string;
  text: string;
  level: number;
};

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");

const extractToc = (content: string): TocItem[] => {
  const items: TocItem[] = [];
  const regex = /^#{2,3}\s+(.*)$/gm;
  let match: RegExpExecArray | null = null;

  while ((match = regex.exec(content))) {
    const text = match[1].trim();
    const level = match[0].startsWith("###") ? 3 : 2;
    items.push({ id: slugify(text), text, level });
  }

  return items;
};

const readPostFile = (slug: string) => {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  return { data: data as PostFrontmatter, content };
};

export const getAllPosts = (): PostListItem[] => {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""))
    .map((slug) => {
      const result = readPostFile(slug);
      if (!result) {
        return null;
      }
      return { slug, frontmatter: result.data };
    })
    .filter((post): post is PostListItem => Boolean(post))
    .filter((post) => !post.frontmatter.draft)
    .sort((a, b) =>
      new Date(a.frontmatter.date).getTime() <
      new Date(b.frontmatter.date).getTime()
        ? 1
        : -1
    );
};

export const getPostBySlug = (slug: string) => {
  const result = readPostFile(slug);
  if (!result) {
    return null;
  }
  const toc = extractToc(result.content);
  return {
    slug,
    frontmatter: result.data,
    content: result.content,
    toc,
  };
};
