import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { z } from "zod";

import { isAdminRequest } from "@/lib/admin";
import { prisma } from "@/lib/db";

const baseSchema = z.object({
  title: z.string().min(1).max(100),
  dateStart: z.string().min(1),
  dateEnd: z.string().optional().nullable(),
  description: z.string().max(500).optional().nullable(),
});

const createSchema = z.object({
  action: z.literal("create"),
  data: baseSchema,
});

const updateSchema = z.object({
  action: z.literal("update"),
  id: z.string().min(1),
  data: baseSchema.partial(),
});

const deleteSchema = z.object({
  action: z.literal("delete"),
  id: z.string().min(1),
});

const payloadSchema = z.union([createSchema, updateSchema, deleteSchema]);

export const POST = async (request: NextRequest) => {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = payloadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  if (parsed.data.action === "create") {
    const event = await prisma.event.create({
      data: {
        title: parsed.data.data.title,
        dateStart: new Date(parsed.data.data.dateStart),
        dateEnd: parsed.data.data.dateEnd
          ? new Date(parsed.data.data.dateEnd)
          : null,
        description: parsed.data.data.description ?? null,
      },
    });
    return NextResponse.json({ event });
  }

  if (parsed.data.action === "update") {
    const event = await prisma.event.update({
      where: { id: parsed.data.id },
      data: {
        title: parsed.data.data.title,
        dateStart: parsed.data.data.dateStart
          ? new Date(parsed.data.data.dateStart)
          : undefined,
        dateEnd: parsed.data.data.dateEnd
          ? new Date(parsed.data.data.dateEnd)
          : parsed.data.data.dateEnd === null
          ? null
          : undefined,
        description:
          parsed.data.data.description === null
            ? null
            : parsed.data.data.description,
      },
    });
    return NextResponse.json({ event });
  }

  await prisma.event.delete({ where: { id: parsed.data.id } });
  return NextResponse.json({ ok: true });
};
