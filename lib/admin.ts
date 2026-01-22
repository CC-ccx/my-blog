import type { NextRequest } from "next/server";

import { getAdminToken, isSameOrigin } from "@/lib/request";

export const isAdminRequest = (request: NextRequest) => {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) {
    return false;
  }
  const token = getAdminToken(request);
  return token === expected && isSameOrigin(request);
};
