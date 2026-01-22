import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { z } from "zod";

import { isAdminRequest } from "@/lib/admin";
import { prisma } from "@/lib/db";

const deleteSchema = z.object({
  id: z.string().min(1),
});

export const POST = async (request: NextRequest) => {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = deleteSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  await prisma.comment.update({
    where: { id: parsed.data.id },
    data: { isDeleted: true },
  });

  return NextResponse.json({ ok: true });
};
