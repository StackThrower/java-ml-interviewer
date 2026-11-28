import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/rag/auth";
import { ReindexBusyError, reindex } from "@/lib/rag/ingest";
import { invalidateRagState } from "@/lib/rag/retrieve";
import { TRACK_IDS, isTrack, type Track } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 600;

/**
 * Rebuilds the pgvector index from KNOWLEDGE_DIR.
 *   POST /api/rag/reindex                       → full rebuild (all tracks)
 *   POST /api/rag/reindex {"tracks":["java"]}   → replace only those tracks
 *   POST /api/rag/reindex?track=java&track=ai   → same, via query string
 */
export async function POST(req: Request) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const url = new URL(req.url);
  const body = (await req.json().catch(() => ({}))) as { tracks?: unknown };
  const requested = [
    ...url.searchParams.getAll("track"),
    ...(Array.isArray(body?.tracks) ? body.tracks : []),
  ];
  const invalid = requested.filter((t) => !isTrack(t));
  if (invalid.length) {
    return NextResponse.json(
      { error: `Unknown track(s): ${invalid.join(", ")}. Valid: ${TRACK_IDS.join(", ")}` },
      { status: 400 },
    );
  }

  try {
    const result = await reindex({ tracks: requested as Track[] });
    invalidateRagState();
    console.log(`[rag] reindex (${result.mode}) indexed ${result.chunks} chunks from ${result.files} files in ${result.durationMs} ms`);
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    if (err instanceof ReindexBusyError) return NextResponse.json({ error: err.message }, { status: 409 });
    console.error("[rag] reindex failed:", err);
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}
