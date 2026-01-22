import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";

export const GET = async () => {
  const events = await prisma.event.findMany({
    orderBy: { dateStart: "asc" },
  });

  return NextResponse.json({ events });
};
