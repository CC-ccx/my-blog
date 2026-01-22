import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { z } from "zod";

import { prisma } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import { getRequestIp, hashIp } from "@/lib/request";

const commentSchema = z.object({
  slug: z.string().min(1),
  nickname: z.string().min(1).max(32),
  content: z.string().min(1).max(1000),
});

const MAX_LINKS = 2;

export const GET = async (request: NextRequest) => {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }

  const comments = await prisma.comment.findMany({
    where: { postSlug: slug, isDeleted: false },
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      nickname: true,
      content: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ comments });
};

export const POST = async (request: NextRequest) => {
  const body = await request.json();
  const parsed = commentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const linkCount = parsed.data.content.match(/https?:\/\//g)?.length ?? 0;
  if (linkCount > MAX_LINKS) {
    return NextResponse.json({ error: "Too many links" }, { status: 400 });
  }

  const ip = getRequestIp(request);
  const { allowed, resetAt } = checkRateLimit(`comment:${ip}`, 5, 10 * 60 * 1000);

  if (!allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded", resetAt },
      { status: 429 }
    );
  }

  const comment = await prisma.comment.create({
    data: {
      postSlug: parsed.data.slug,
      nickname: parsed.data.nickname,
      content: parsed.data.content,
      ipHash: hashIp(ip),
    },
    select: {
      id: true,
      nickname: true,
      content: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ comment }, { status: 201 });
};
