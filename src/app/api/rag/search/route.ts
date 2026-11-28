import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/rag/auth";
import { search } from "@/lib/rag/retrieve";
import { TRACK_IDS, isTrack } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Debug retrieval: GET /api/rag/search?track=java&q=happens-before&k=5 */
export async function GET(req: Request) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const url = new URL(req.url);
  const track = url.searchParams.get("track");
  const q = (url.searchParams.get("q") ?? "").slice(0, 1000);
  const k = Math.min(20, Math.max(1, Number(url.searchParams.get("k")) || 5));
  if (!isTrack(track)) {
    return NextResponse.json({ error: `track must be one of: ${TRACK_IDS.join(", ")}` }, { status: 400 });
  }
  if (!q.trim()) return NextResponse.json({ error: "q is required" }, { status: 400 });

  try {
    return NextResponse.json({ track, q, results: await search(track, [q], k) });
  } catch (err) {
    console.error("[rag] search failed:", err);
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}
