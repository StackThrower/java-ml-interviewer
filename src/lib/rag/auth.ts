import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { RAG_CONFIG } from "./config";

/** Checks `Authorization: Bearer <RAG_ADMIN_TOKEN>`. Returns an error response, or null when allowed. */
export function requireAdmin(req: Request): NextResponse | null {
  if (!RAG_CONFIG.enabled) {
    return NextResponse.json({ error: "RAG is disabled: DATABASE_URL is not set." }, { status: 503 });
  }
  if (!RAG_CONFIG.adminToken) return null; // open in local development
  const header = req.headers.get("authorization") ?? "";
  const given = Buffer.from(header.replace(/^Bearer\s+/i, ""));
  const expected = Buffer.from(RAG_CONFIG.adminToken);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}
