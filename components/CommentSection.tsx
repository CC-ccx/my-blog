"use client";

import { useEffect, useState } from "react";

type Comment = {
  id: string;
  nickname: string;
  content: string;
  createdAt: string;
};

type Props = {
  slug: string;
};

export const CommentSection = ({ slug }: Props) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [nickname, setNickname] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const loadComments = async () => {
    const res = await fetch(`/api/comments?slug=${slug}`);
    if (!res.ok) {
      return;
    }
    const data = await res.json();
    setComments(data.comments);
  };

  useEffect(() => {
    loadComments();
  }, [slug]);

  const submitComment = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus(null);
    const res = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, nickname, content }),
    });

    if (!res.ok) {
      const data = await res.json();
      setStatus(data.error ?? "提交失败");
      return;
    }

    setNickname("");
    setContent("");
    setStatus("已发布");
    await loadComments();
  };

  return (
    <section className="space-y-4 border-t border-zinc-200 pt-8">
      <h2 className="text-xl font-semibold">评论</h2>
      <form className="space-y-3" onSubmit={submitComment}>
        <input
          className="w-full rounded border border-zinc-200 px-3 py-2"
          placeholder="昵称"
          value={nickname}
          maxLength={32}
          required
          onChange={(event) => setNickname(event.target.value)}
        />
        <textarea
          className="min-h-[120px] w-full rounded border border-zinc-200 px-3 py-2"
          placeholder="写下你的评论..."
          value={content}
          maxLength={1000}
          required
          onChange={(event) => setContent(event.target.value)}
        />
        <button
          className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white"
          type="submit"
        >
          发布评论
        </button>
        {status ? <p className="text-sm text-zinc-500">{status}</p> : null}
      </form>

      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-sm text-zinc-500">暂无评论。</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="rounded border border-zinc-100 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{comment.nickname}</span>
                <span className="text-zinc-500">
                  {new Date(comment.createdAt).toLocaleString()}
                </span>
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm text-zinc-700">
                {comment.content}
              </p>
            </div>
          ))
        )}
      </div>
    </section>
  );
};
