"use client";

import { useEffect, useState } from "react";

type Comment = {
  id: string;
  postSlug: string;
  nickname: string;
  content: string;
  createdAt: string;
  isDeleted: boolean;
};

type EventItem = {
  id: string;
  title: string;
  dateStart: string;
  dateEnd?: string | null;
  description?: string | null;
};

const ADMIN_KEY = "admin-token";

export const AdminClient = () => {
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [newEvent, setNewEvent] = useState({
    title: "",
    dateStart: "",
    dateEnd: "",
    description: "",
  });

  useEffect(() => {
    const stored = window.localStorage.getItem(ADMIN_KEY) ?? "";
    setToken(stored);
  }, []);

  const saveToken = () => {
    window.localStorage.setItem(ADMIN_KEY, token);
    setStatus("Token 已保存");
    loadAll();
  };

  const request = async (input: RequestInfo, init?: RequestInit) =>
    fetch(input, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        "x-admin-token": token,
        ...(init?.headers ?? {}),
      },
    });

  const loadAll = async () => {
    if (!token) {
      return;
    }
    const [commentRes, eventRes] = await Promise.all([
      request("/api/admin/comments"),
      request("/api/events"),
    ]);

    if (commentRes.ok) {
      const data = await commentRes.json();
      setComments(data.comments);
    }

    if (eventRes.ok) {
      const data = await eventRes.json();
      setEvents(data.events);
    }
  };

  const deleteComment = async (id: string) => {
    const res = await request("/api/admin/comments/delete", {
      method: "POST",
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      setComments((prev) =>
        prev.map((comment) =>
          comment.id === id ? { ...comment, isDeleted: true } : comment
        )
      );
    }
  };

  const createEvent = async (event: React.FormEvent) => {
    event.preventDefault();
    const res = await request("/api/admin/events", {
      method: "POST",
      body: JSON.stringify({
        action: "create",
        data: {
          title: newEvent.title,
          dateStart: newEvent.dateStart,
          dateEnd: newEvent.dateEnd || null,
          description: newEvent.description || null,
        },
      }),
    });

    if (res.ok) {
      const data = await res.json();
      setEvents((prev) => [...prev, data.event]);
      setNewEvent({ title: "", dateStart: "", dateEnd: "", description: "" });
    }
  };

  const updateEvent = async (event: EventItem) => {
    const res = await request("/api/admin/events", {
      method: "POST",
      body: JSON.stringify({
        action: "update",
        id: event.id,
        data: {
          title: event.title,
          dateStart: event.dateStart,
          dateEnd: event.dateEnd ?? null,
          description: event.description ?? null,
        },
      }),
    });

    if (res.ok) {
      setStatus("事件已更新");
    }
  };

  const deleteEvent = async (id: string) => {
    const res = await request("/api/admin/events", {
      method: "POST",
      body: JSON.stringify({ action: "delete", id }),
    });

    if (res.ok) {
      setEvents((prev) => prev.filter((event) => event.id !== id));
    }
  };

  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">管理口令</h2>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            className="w-full rounded border border-zinc-200 px-3 py-2"
            placeholder="ADMIN_TOKEN"
            value={token}
            onChange={(event) => setToken(event.target.value)}
          />
          <button
            className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white"
            type="button"
            onClick={saveToken}
          >
            保存
          </button>
        </div>
        {status ? <p className="text-sm text-zinc-500">{status}</p> : null}
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">评论管理</h2>
          <button
            className="text-sm text-blue-600"
            type="button"
            onClick={loadAll}
          >
            刷新
          </button>
        </div>
        <div className="space-y-3">
          {comments.length === 0 ? (
            <p className="text-sm text-zinc-500">暂无评论。</p>
          ) : (
            comments.map((comment) => (
              <div
                key={comment.id}
                className="rounded border border-zinc-100 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <div className="space-x-2">
                    <span className="font-medium">{comment.nickname}</span>
                    <span className="text-zinc-500">/{comment.postSlug}</span>
                  </div>
                  <span className="text-zinc-500">
                    {new Date(comment.createdAt).toLocaleString()}
                  </span>
                </div>
                <p className="mt-2 whitespace-pre-wrap text-sm text-zinc-600">
                  {comment.content}
                </p>
                <div className="mt-3">
                  {comment.isDeleted ? (
                    <span className="text-xs text-red-500">已删除</span>
                  ) : (
                    <button
                      className="text-xs text-red-600"
                      type="button"
                      onClick={() => deleteComment(comment.id)}
                    >
                      软删除
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">日历事件管理</h2>
        <form className="space-y-3" onSubmit={createEvent}>
          <input
            className="w-full rounded border border-zinc-200 px-3 py-2"
            placeholder="标题"
            value={newEvent.title}
            onChange={(event) =>
              setNewEvent((prev) => ({ ...prev, title: event.target.value }))
            }
            required
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              className="w-full rounded border border-zinc-200 px-3 py-2"
              type="date"
              value={newEvent.dateStart}
              onChange={(event) =>
                setNewEvent((prev) => ({
                  ...prev,
                  dateStart: event.target.value,
                }))
              }
              required
            />
            <input
              className="w-full rounded border border-zinc-200 px-3 py-2"
              type="date"
              value={newEvent.dateEnd}
              onChange={(event) =>
                setNewEvent((prev) => ({
                  ...prev,
                  dateEnd: event.target.value,
                }))
              }
            />
          </div>
          <textarea
            className="min-h-[80px] w-full rounded border border-zinc-200 px-3 py-2"
            placeholder="描述"
            value={newEvent.description}
            onChange={(event) =>
              setNewEvent((prev) => ({
                ...prev,
                description: event.target.value,
              }))
            }
          />
          <button
            className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white"
            type="submit"
          >
            新增事件
          </button>
        </form>

        <div className="space-y-3">
          {events.length === 0 ? (
            <p className="text-sm text-zinc-500">暂无事件。</p>
          ) : (
            events.map((event) => (
              <div key={event.id} className="rounded border border-zinc-100 p-4">
                <div className="grid gap-2">
                  <input
                    className="w-full rounded border border-zinc-200 px-3 py-2"
                    value={event.title}
                    onChange={(e) =>
                      setEvents((prev) =>
                        prev.map((item) =>
                          item.id === event.id
                            ? { ...item, title: e.target.value }
                            : item
                        )
                      )
                    }
                  />
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input
                      className="w-full rounded border border-zinc-200 px-3 py-2"
                      type="date"
                      value={event.dateStart.slice(0, 10)}
                      onChange={(e) =>
                        setEvents((prev) =>
                          prev.map((item) =>
                            item.id === event.id
                              ? { ...item, dateStart: e.target.value }
                              : item
                          )
                        )
                      }
                    />
                    <input
                      className="w-full rounded border border-zinc-200 px-3 py-2"
                      type="date"
                      value={event.dateEnd?.slice(0, 10) ?? ""}
                      onChange={(e) =>
                        setEvents((prev) =>
                          prev.map((item) =>
                            item.id === event.id
                              ? { ...item, dateEnd: e.target.value || null }
                              : item
                          )
                        )
                      }
                    />
                  </div>
                  <textarea
                    className="min-h-[70px] w-full rounded border border-zinc-200 px-3 py-2"
                    value={event.description ?? ""}
                    onChange={(e) =>
                      setEvents((prev) =>
                        prev.map((item) =>
                          item.id === event.id
                            ? { ...item, description: e.target.value }
                            : item
                        )
                      )
                    }
                  />
                </div>
                <div className="mt-3 flex flex-wrap gap-3">
                  <button
                    className="rounded bg-zinc-900 px-3 py-1 text-xs font-medium text-white"
                    type="button"
                    onClick={() => updateEvent(event)}
                  >
                    保存更新
                  </button>
                  <button
                    className="text-xs text-red-600"
                    type="button"
                    onClick={() => deleteEvent(event.id)}
                  >
                    删除事件
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
