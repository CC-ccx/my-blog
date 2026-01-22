import crypto from "node:crypto";
import type { NextRequest } from "next/server";

export const getRequestIp = (request: NextRequest) => {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim();
  }
  return request.headers.get("x-real-ip") ?? "unknown";
};

export const hashIp = (ip: string) =>
  crypto.createHash("sha256").update(ip).digest("hex");

export const isSameOrigin = (request: NextRequest) => {
  const origin = request.headers.get("origin");
  if (!origin) {
    return true;
  }

  const host = request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") ?? "http";
  if (!host) {
    return false;
  }
  const expected = `${proto}://${host}`;
  return origin === expected;
};

export const getAdminToken = (request: NextRequest) =>
  request.headers.get("x-admin-token") ?? "";
